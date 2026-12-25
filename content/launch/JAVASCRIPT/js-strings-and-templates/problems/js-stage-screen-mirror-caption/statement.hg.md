Festival stage ke peeche ka screen mirror se dekha jaata hai, isliye caption ka **har word** apne characters ulte order mein bheja jaana chahiye. Words apni jagah par rehte hain. Captions mein emoji hote hain, aur emoji tootna nahi chahiye.

*Code point* ek Unicode character hota hai. JavaScript ka `length` iski jagah *code units* ginta hai: zyadatar characters 1 unit lete hain, par kai emoji 2 lete hain (*surrogate pair*).

**`mirrorCaption(text)` likho jo array `[units, points, mirrored]` return kare:**

- `units`: `text` ka `length`;
- `points`: `text` mein code points ki ginti, spaces bhi;
- `mirrored`: `text` jisme har word ke code points ulte hain. Words ek ek space se alag hain.

Input ka har emoji bilkul ek code point hai.
