A page uses tags: an **opening tag** like `<poem>` and the **closing tag** of the same name, `</poem>`. Parts can sit inside parts, so `<sec> <poem> </poem> </sec>` is a poem inside a section. A page is **correct** when every closing tag closes the newest open part with the same name, and nothing is left open at the end: `<a> <b> </b> </a>` is correct, `<a> <b> </a> </b>` is not.

**For each page, print `OK d` if it is correct, where `d` is the deepest nesting (most parts open at once). Otherwise print `BAD i`, where `i` is the position (from 1) of the first closing tag that does not fit. If every closing tag fits but parts are still open at the end, print `BAD m+1`, where `m` is the number of tags.**

A closing tag does not fit when no part is open, or the newest open part has a different name.

Write a function `checkTags(tokens)` (in Python and C: `check_tags`) that returns the answer for one page.
