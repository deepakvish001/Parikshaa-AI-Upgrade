Collect all photo numbers from an API whose answers link to the next page.

A photo archive needs the list of all photos of one district for a book. The answers do not say how many pages there are.

**Write `photo_numbers(client, start)`.** `start` is the address of the first page. `client.get(address)` makes one call and returns a dict:

- `"photos"`: a list of photo numbers. It can be empty, even in the middle.
- `"links"`: a list of dicts such as `{"rel": "next", "href": "/photos?district=Bhind&at=q81"}`. `rel` says what the link is for: `self`, `first`, `prev`, `next` or `last`. They come in any order, and some can be absent. Sometimes `links` is missing completely, when the whole result fits on one page.

The next page is behind the link `next`. Use its `href` exactly as it is; the archive refuses addresses it has not made. When there is no such link, or its `href` is `null`, this page was the last one.

**Return the list of all photo numbers**, in the order they come. A number that comes twice stays twice.
