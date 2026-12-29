**Find the number that is written only once in a sorted page of tokens.** Every other token number on the page is written exactly twice. There are several pages, and `q` questions each name a page; the same page may be asked many times.

Write the function `lonelyToken(page, size)` (in Python and C: `lonely_token`) that returns this number for one page. It is called once for every question, so it must be much faster than reading the whole page: aim for O(log size).
