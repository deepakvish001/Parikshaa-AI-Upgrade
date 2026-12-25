A screen behind the festival stage is seen through a mirror, so **each word** of a caption must be sent with its characters in reverse order. The words stay in their places. Captions contain emoji, and an emoji must not break.

A *code point* is one Unicode character. JavaScript's `length` counts *code units* instead: most characters take 1 unit, but many emoji take 2 (a *surrogate pair*).

**Write `mirrorCaption(text)` that returns an array `[units, points, mirrored]`:**

- `units`: the `length` of `text`;
- `points`: the number of code points in `text`, spaces included;
- `mirrored`: `text` with the code points of every word reversed. Words are separated by single spaces.

Every emoji in the input is exactly one code point.
