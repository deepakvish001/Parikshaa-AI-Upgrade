Export all results of one search, following the bookmark that each page gives you.

An archive of old letters answers the searches. With most of them the export works; with some it dies in the middle, and the archive says only `unknown bookmark`.

**Write `export_letters(client, q)`.** `q` is the search text. `client.get(address)` makes one call. The address is one text:

- first page: `/letters?q=<search text>`
- every later page: `/letters?q=<search text>&bookmark=<bookmark>`

It returns `{"letters": [...], "bookmark": "..."}`. The bookmark leads to the next page; `null` means that this was the last page.

- Any signs can be in a bookmark, and the archive must get back **exactly** the text it gave. The same goes for the search text.
- The archive reads an address as every web server does: `&` and `=` separate the fields, `#` ends the address, `+` is read as a space, and `%` with two hex digits is one byte of UTF-8 text.
- Spaces and letters outside ASCII are refused.

**Return the list of all letter numbers**, in the order they come, even if one comes twice.
