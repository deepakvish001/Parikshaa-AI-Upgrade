Riya edits the school magazine. The students send their pages in a simple tag format: a part of the page starts with an **opening tag** like `<poem>` and ends with the **closing tag** of the same name, `</poem>`. Parts can sit inside other parts, so `<sec> <poem> </poem> </sec>` is a poem inside a section. Tag names are short words in small letters.

A page is **correct** when every closing tag closes the newest part that is still open, with the same name, and no part is left open at the end. So `<a> <b> </b> </a>` is correct, but `<a> <b> </a> </b>` is not: `</a>` comes while `<b>` is the newest open part.

Riya's checker reads the tags of a page from left to right.

**For each page, print `OK d` if it is correct, where `d` is the deepest nesting (the largest number of parts open at the same time). Otherwise print `BAD i`, where `i` is the position (counting from 1) of the first closing tag that does not fit. If every closing tag fits but some parts are still open at the end, print `BAD m+1`, where `m` is the number of tags.**

A closing tag does not fit when no part is open, or when the newest open part has a different name.

Write a function `checkTags(tokens)` (in Python and C: `check_tags`) that returns the answer for one page.
