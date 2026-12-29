Cursor wale text par typing commands lagao aur aakhri text print karo.

Text shuru me khaali hai. Cursor letters ke beech, ya shuru ya end par hota hai.

- `I c`: letter `c` type karo; wo cursor ke **left** me jaata hai.
- `B`: cursor ke theek **left** wala letter mitao; shuru me kuch nahi.
- `L`: cursor ek left; shuru me kuch nahi.
- `R`: ek right; end me kuch nahi.

**Saare `n` commands ke baad text print karo**, koi letter na bache to `EMPTY`.

Letters ki **doubly linked list** aur cursor ke theek left wale node ka pointer `cur` rakho. `insertChar(c)`, `backspace()`, `moveLeft()`, `moveRight()` likho (Python aur C me: `insert_char`, `backspace`, `move_left`, `move_right`), asli nodes ya array pool se.

> **Note:** Pehle letter se pehle aur aakhri ke baad do sentinel nodes har special case hata dete hain.
