Harsh studies old letters. The archive lets him search them, and your code should export all results of one search. With most searches the export works. With some it dies in the middle, and the archive says only `unknown bookmark`.

**Write `export_letters(client, q)`.** `q` is the search text. Return the list of all letter numbers, in the order they come, even if one comes twice.

`client.get(address)` makes one call. The address is one text:

- first page: `/letters?q=<search text>`
- every later page: `/letters?q=<search text>&bookmark=<bookmark>`

It returns `{"letters": [...], "bookmark": "..."}`. The bookmark leads to the next page; `null` means that this was the last page. What a bookmark is made of is the archive's own business: any signs can be in it, and the archive must get back **exactly** the text it gave. The same goes for the search text, which has to be in every address.

The archive reads an address as every web server does: `&` and `=` separate the fields, `#` ends the address, `+` is read as a space, and `%` with two hex digits is one byte of UTF-8 text. Spaces and letters outside ASCII are refused.

The program around your function plays the archive. It prints what you returned and the number of calls, or the reason why the archive refused.
