Joseph runs a photo archive of old newspapers. He wants a list of all photos of a district for a book. The archive's answers do not say how many pages there are, but each answer carries links to other pages.

**Write `photo_numbers(client, start)`.** It returns the list of all photo numbers, in the order they come; a number that comes twice stays twice. `start` is the address of the first page.

`client.get(address)` makes one call and returns a dict:

- `"photos"`: a list of photo numbers. It can be empty, even in the middle.
- `"links"`: a list of dicts with `rel` and `href`, such as `{"rel": "next", "href": "/photos?district=Bhind&at=q81"}`. `rel` says what the link is for: `self`, `first`, `prev`, `next` or `last`. They come in any order, and some can be absent. When the whole result fits on one page, the archive sometimes leaves out `links` completely.

The next page is behind the link `next`. Use its `href` exactly as it is; the archive refuses addresses it has not made. When there is no such link, or its `href` is `null`, this page was the last one.

The program around your function plays the archive and prints what you returned and every address you asked for.
