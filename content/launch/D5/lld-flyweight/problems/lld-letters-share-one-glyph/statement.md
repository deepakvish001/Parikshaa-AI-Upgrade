**Write the classes `GlyphShelf` and `Page`**, so that a page full of letters needs only one glyph object for each pair of letter and font.

Two things are given. A `Glyph` has one method, `draw(place)`, which returns its text at that place, like `a/serif@3`. A `Foundry` has one method, `cast(letter, font)`, which makes a new `Glyph`. Casting is costly, and the foundry writes down every call.

- `GlyphShelf(foundry)` starts empty. `get(letter, font)` returns the glyph for this pair. The foundry is asked only the first time; after that the **same object** comes back.
- `Page(shelf)` starts empty and has three methods:
  - `type(letter, font)` puts a letter at the end of the page. It takes the glyph from the shelf at once.
  - `glyphAt(place)` returns the glyph object at a place. Places start at `1`, and only places on the page are asked for.
  - `draw()` returns a list: the text of every glyph at its own place, in order.

Many pages may use one shelf, and then they share its glyphs. Two shelves share nothing: each asks its own foundry.

In Python `glyphAt` is `glyph_at`.
