**Write `page_link(book, start)`: build the link that opens a rule book at a passage's page, and the label the student reads.**

A university's links open the cover of a long PDF. A viewer counts every page of the file from 1, but the front pages carry no printed number, so the printed "page 1" comes later.

`start` is the place of the passage's first character in the text of the whole book, counted from 0. `book` is a dict:

- `folder`: the folder's web address, ending in `/`;
- `file`: the file's name, as typed;
- `front`: how many front pages carry no printed number;
- `pages`: for each page of the file in order, the place in the text where it begins. A scanned page has no text, so it begins where the next one begins. For a web page (not a PDF) the list is empty.

The passage stands on the page that holds its first character. **Return a dict:**

- `link`: the folder, the file's name, then `#page=` and the page **counted in the file**. In the name every character except `A` to `Z`, `a` to `z`, `0` to `9`, `-`, `_`, `.` and `~` is written as its UTF-8 bytes, each as `%` and two capital hex digits: a space is `%20`.
- `label`: `page 3` for the **printed** number, or `front page 2` for a front page, counted in the file.

For a web page leave out `#page=...`, and `label` is `None`.
