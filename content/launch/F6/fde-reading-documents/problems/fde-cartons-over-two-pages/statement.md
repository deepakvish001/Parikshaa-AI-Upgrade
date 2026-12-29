Join the tables of a packing list, one from each page, into one list of goods, and check the printed sums.

A customs broker's reader gives each page as its own table. A row cut by the page break, `Taps, chrome` and then `and brass, half inch`, lost its second half.

**Write `join_pages(pages)`.** A page is a list of rows. A row has three text cells: carton, goods, pieces, with no spaces at their ends.

Take the rows of all pages in order. For each row the **first** rule that fits holds. Capital letters do not matter in rules 1, 2 and 4.

1. **Not goods.** All three cells are empty, or the carton cell is `carton`, a page heading: leave the row out.
2. **A printed sum.** The goods cell is `carried forward`, `brought forward` or `total`: no goods row. This page is doubtful if its pieces are not the sum of the pieces of all goods rows so far, on all pages.
3. **The rest of a row.** The pieces cell is empty: add the goods text, after one space, to the goods of the last goods row, also on the page before.
4. **Goods.** Every other row. If its carton cell is empty, `"` or `do`, it has the carton of the last goods row.

**Return** a dict with:

- `rows`: a list of `{"carton", "goods", "pieces"}`, with `pieces` as a number;
- `doubt`: the numbers of the doubtful pages from small to large, each once. The first page has the number 1.
