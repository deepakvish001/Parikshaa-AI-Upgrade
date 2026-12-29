## Problem

**Let all equal letters of a page use one glyph object.**

```text
Input          Output
7              d/serif@1 a/serif@2 d/serif@3
type d serif   yes
type a serif   no
type d serif   d:serif a:serif
draw
same 1 3
same 1 2
cast
```

The letter d is typed twice and cast once. Places 1 and 3 hold the same object, and drawing it at 1 and at 3 gives two texts.

## Understand The Problem

- Letter and font never change, so they live inside the glyph.
- The place belongs to one use of the glyph, so it comes in as an argument of `draw`.
- The foundry's notes show how many objects were really made.

> **Note:** This is the flyweight pattern: the shared part is inside the object, the part of each use stays outside.

## Coming Up With The Solution

### Example 1: a wedding card with a few letters

Type s, i, t, a in serif, then page two with s, i, a. Page one casts four glyphs. Page two casts none, since all three are on the shelf.

**Why this example?** The second page shows that the shelf, and not the page, owns the glyphs.

### Brute force

Cast a glyph inside `type` every time. The drawn text is right, so nobody notices. But 2000 letters cost 2000 castings, and `same` says no for two equal letters.

### Optimal

Only the shelf may ask the foundry. It keeps a map from the pair letter and font to its glyph and asks when the pair is missing. The page holds references and counts places. Making and using are apart, so any number of pages can share one shelf.

```text
 Page --------------> GlyphShelf --------> «interface» Foundry
 type, glyphAt, draw  get(letter, font)    cast(letter, font)
   |                       |                     |
   | 0..* in order         | one for each pair   | makes
   v                       v                     v
   +-------------------> Glyph <-----------------+
                         draw(place)
```

## Writing The Solution

Make one `GlyphShelf`, run the operations of the input on it in order, and print each answer.

[[code-tabs]]

## Testing / Reflection

The time complexity is O(1) to type a letter and the extra space is O(k) glyphs for k pairs, and a list of n references.

Common mistake: Making the map a static field to share as much as possible. Then two shelves with two foundries mix their glyphs, and the second foundry is never asked. Share through the object that was handed in.

**Put what is equal inside the shared object, and hand in what differs.**
