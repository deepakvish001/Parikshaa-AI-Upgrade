**Write `readEntry(row)`.** It turns one gate register row, an array `[name, room, hour, bag1, bag2, ...]`, into an array of four things: `[name, room, hour, bags]`. Rows may stop early or have blanks.

- A missing or blank `name` becomes `"guest"`, `room` becomes `100`, and `hour` becomes `21`.
- Blank means the value is `undefined`. The hour `0` is midnight: it is a real value and stays `0`.
- `bags` is an array of everything after the third place, in order. It is empty if there is nothing. A blank bag does not happen.

The program around your function is written for you. It prints the name, room, hour, the number of bags and then the bags.
