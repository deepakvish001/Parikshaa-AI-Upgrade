Collect the numbers of all public cards from an API that gives them page by page.

A museum's new website should show every coin card that is marked public. The first try showed only some of them.

**Write `public_cards(client)`.**

- `client.page(n)` makes one call and returns page `n`: a list of cards such as `{"no": "C-104", "title": "Copper half anna", "public": true}`.
- The first page is page `1`.
- After the last card, a page is an empty list. This is the **only** sign of the end: pages can have different sizes.

A card is public only when `public` is `true`. When the field is `false`, `null` or not there at all, leave the card out: nobody has allowed it yet.

Ask for each page once, in order, and stop after the first empty page.

**Return a list with the `no` of every public card**, in the order the catalogue gives them.
