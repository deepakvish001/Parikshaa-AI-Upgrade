**`GlyphShelf` aur `Page` classes likho**, taaki letters se bhare page ko letter aur font ki har jodi ke liye sirf ek glyph object chahiye.

Do cheezein di hui hain. `Glyph` ka ek method hai, `draw(place)`, jo us jagah par apna text deta hai, jaise `a/serif@3`. `Foundry` ka ek method hai, `cast(letter, font)`, jo naya `Glyph` banata hai. Cast karna mehenga hai, aur foundry har call likh leti hai.

- `GlyphShelf(foundry)` khaali shuru hota hai. `get(letter, font)` is jodi ka glyph deta hai. Foundry se sirf pehli baar poochha jaata hai; uske baad **wahi object** wapas aata hai.
- `Page(shelf)` khaali shuru hota hai aur uske teen methods hain:
  - `type(letter, font)` page ke ant mein ek letter rakhta hai. Wo glyph usi waqt shelf se leta hai.
  - `glyphAt(place)` us jagah ka glyph object deta hai. Jagah `1` se shuru hoti hai, aur sirf page par maujood jagah poochhi jaati hai.
  - `draw()` ek list deta hai: har glyph ka text uski apni jagah par, kram se.

Kai pages ek hi shelf istemal kar sakte hain, tab wo uske glyphs share karte hain. Do shelves kuch share nahi karte: har ek apni foundry se poochhta hai.

Python mein `glyphAt` ka naam `glyph_at` hai.
