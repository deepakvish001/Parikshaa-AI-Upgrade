A pump maker's manuals were turned into text page by page. Every page brought its printed top and bottom with it: "Service manual TR-20 Rev C" and "Page 41". Now the search for "TR-20 seal" returns page 1, page 2, page 3 …, because the words "TR-20" are on every page. Sentences that go over two pages have a page number in the middle.

**Write `clean_pages(pages)`.** `pages` is the list of pages of one manual, each page a list of lines. Return the pages in the same order without the printed tops and bottoms.

- The **edge** of a page is its first two lines and its last two lines. A page with 4 lines or fewer is all edge.
- Two lines count as **alike** if they are equal once every run of digits (`0` to `9`) is replaced by one `#`. So "Page 9" and "Page 10" are alike.
- Left and right pages of a book often have different tops. So an edge line is a printed top or bottom if a line like it is in the edge of **at least 2 pages** and of **at least a third of all pages** of the manual. A page counts once, even if it has two such lines.
- Remove these lines **from the edges only**. A warning in the middle of a page stays, however often it is repeated.

A page may lose all its lines. It stays in the list as `[]`, so that page numbers still fit.
