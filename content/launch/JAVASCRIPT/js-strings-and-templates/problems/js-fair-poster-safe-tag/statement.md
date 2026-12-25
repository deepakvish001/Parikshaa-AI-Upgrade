The fair committee builds its web posters with template literals. Stall owners type their own names, so a `<` or a `&` from them must not change the page.

**Write the tag function `safe`, used as ``safe`...${value}...` ``, that returns the finished string.**

- The literal parts of the template stay **exactly** as they are.
- Each value is turned into text and escaped: `&` becomes `&amp;`, `<` becomes `&lt;`, `>` becomes `&gt;`, `"` becomes `&quot;`, `'` becomes `&#39;`.
- A value may be a string or a number.
- A value may also be an array of strings: escape every item and join them with `, ` (comma and space). An empty array gives empty text.

The program calls `safe` with these five templates and prints the result:

| kind | template |
|---|---|
| 1 | ``safe`<h1>${a}</h1>` `` |
| 2 | ``safe`<p title="${a}">${b} - Rs ${price}</p>` `` |
| 3 | ``safe`<ul><li>${items}</li></ul>` `` |
| 4 | ``safe`${a}${b}` `` |
| 5 | ``safe`<b>open & free</b>` `` |
