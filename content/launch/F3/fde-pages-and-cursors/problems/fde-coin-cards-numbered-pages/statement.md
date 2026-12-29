Farida keeps the coin room of a city museum. Her new website should show every coin card that is marked public, and the first try showed only some of them. The cards come from the museum's catalogue, page by page.

**Write `public_cards(client)`.** It returns a list with the `no` of every public card, in the order the catalogue gives them.

- `client.page(n)` makes one call and returns page `n`: a list of cards such as `{"no": "C-104", "title": "Copper half anna", "public": true}`.
- The first page is page `1`.
- After the last card, a page is an empty list. This is the **only** sign of the end: pages can have different sizes.

A card is public only when `public` is `true`. When the field is `false`, `null` or not there at all, nobody has allowed the card yet, so leave it out.

Ask for each page once, in order, and stop after the first empty page. The program around your function plays the catalogue and prints what you returned and the page numbers you asked for.
