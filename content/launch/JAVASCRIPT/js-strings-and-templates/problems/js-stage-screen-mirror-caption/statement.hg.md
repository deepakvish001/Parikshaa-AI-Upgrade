**`mirrorCaption(text)` likho jo array `[units, points, mirrored]` return kare:**

- `units`: `text` ka `length`;
- `points`: `text` mein code points ki ginti, spaces bhi;
- `mirrored`: `text` jisme har word ke code points ulte hain. Words ek ek space se alag hain aur apni jagah par rehte hain.

*Code point* ek Unicode character hota hai. JavaScript ka `length` iski jagah *code units* ginta hai: zyadatar characters 1 unit lete hain, par kai emoji 2 lete hain (*surrogate pair*). Input ka har emoji bilkul ek code point hai, aur wo tootna nahi chahiye.
