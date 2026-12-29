A customs broker reads packing lists page by page. Each page comes back as a clean table, but nobody joined the tables. At the port, an officer opened carton 14 and found brass taps that were on no list. On page 1 the row said `Taps, chrome`, and page 2 began with the rest of it: `and brass, half inch`.

**Write `join_pages(pages)`.** A page is a list of rows, and a row has three text cells: carton, goods, pieces. The cells have no spaces at their ends. Take the rows of all pages in order. For each row the **first** rule that fits holds; capital letters do not matter in rules 1 and 2:

1. **Not goods.** All three cells are empty, or the carton cell is `carton`, the heading that each page repeats: leave it out.
2. **A printed sum.** The goods cell is `carried forward`, `brought forward` or `total`: it is no goods row. Its pieces should be the sum of the pieces of all goods rows so far, on all pages. If they are not, this page is doubtful.
3. **The rest of a row.** The pieces cell is empty: add the goods text, after one space, to the goods of the last goods row, also when that row is on the page before.
4. **Goods.** Everything else is a new goods row. If its carton cell is empty, `"` or `do`, the goods are in the same carton as the last goods row.

Return a dict with `rows`, a list of `{"carton", "goods", "pieces"}` with `pieces` as a number, and `doubt`, the numbers of the doubtful pages from small to large, each once. The first page has the number 1.
