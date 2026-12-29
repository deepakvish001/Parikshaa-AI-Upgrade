Under each answer the helper of Sarvodaya University shows a link to the rule book. Students tap it, land on the cover of a 90-page PDF, and close it. The link should open the page where the rule stands.

Page numbers are the trouble. A viewer counts every page of the file from 1. But the paper copy has a cover, a message from the vice chancellor and a contents list in front, without numbers, so its "page 1" comes later.

**Write `page_link(book, start)`.** `start` is the place of the passage's first character in the text of the whole book, counted from 0. `book` is a dict:

- `folder`: the web address of the folder, ending in `/`;
- `file`: the file's name, as the office typed it;
- `front`: how many pages at the front carry no printed number;
- `pages`: for every page of the file in order, the place in the whole text where that page begins. A scanned page has no text, so it begins where the next page begins. For a notice that is a web page and not a PDF, the list is empty.

The passage stands on the page that holds its first character. Return a dict:

- `link`: the folder, the file's name, then `#page=` and the page **counted in the file**. In the name every character except `A` to `Z`, `a` to `z`, `0` to `9`, `-`, `_`, `.` and `~` is written as its UTF-8 bytes, each as `%` and two capital hex digits: a space is `%20`.
- `label`: what the student reads: `page 3` for the **printed** number, or `front page 2` for a page of the front part, counted in the file.

For a web page leave out `#page=...`, and `label` is `None`.
