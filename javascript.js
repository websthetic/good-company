// Stub for Eleventy JS extension
// This allows Eleventy to process JS files without errors

module.exports = {
  // You can add build or minify logic here later
  compile: async function (inputContent, inputPath) {
    // Simply return the JS content as-is for now
    return async () => inputContent;
  },
};
