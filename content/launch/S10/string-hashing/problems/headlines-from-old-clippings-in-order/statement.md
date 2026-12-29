You have one `page` of `n` letters and `h` headlines. Each headline is a list of **clippings** glued together in the given order. A clipping `(l, r)` is the text of the page from position `l` to position `r`, both included.

**Sort the headlines in dictionary order and give their numbers in that order.**

- Compare letter by letter.
- A headline that is the start of a longer one comes first.
- Headlines are numbered from 1, and headlines with exactly the same text keep the smaller number first.
- How a headline is cut into clippings does not matter, only its text.

Write the function `sortHeadlines(page, headlines)` (in Python and C: `sort_headlines`) that returns the `h` numbers.
