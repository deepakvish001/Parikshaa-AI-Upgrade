Remove the printed tops and bottoms from the pages of a manual.

A pump maker's manuals became text page by page, each with its "Service manual TR-20 Rev C" and "Page 41". Now a search for "TR-20 seal" returns page 1, page 2, page 3 …

**Write `clean_pages(pages)`.** `pages` is the list of pages of one manual, each a list of lines.

- The **edge** of a page is its first two and its last two lines. A page with 4 lines or fewer is all edge.
- Two lines are **alike** if they are equal once every run of digits (`0` to `9`) is replaced by one `#`. So "Page 9" and "Page 10" are alike.
- An edge line is a printed top or bottom if a line like it is in the edge of **at least 2 pages** and of **at least a third of all pages**. A page counts once, even with two such lines.
- Remove these lines **from the edges only**. A repeated warning in the middle of a page stays.

**Return the pages in the same order without these lines.** A page that loses all its lines stays as `[]`, so that page numbers still fit.
