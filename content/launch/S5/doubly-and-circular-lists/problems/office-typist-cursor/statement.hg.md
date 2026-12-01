School office me Lata ji board ke liye notices type karti hain. Unka purana typing program text aur ek **cursor** dikhata hai, ek patli line jo do letters ke beech baithti hai (ya shuruaat ya ant par). Text khaali shuru hota hai. Wo chaar commands use karti hain:

- `I c`: cursor par letter `c` type karo. Letter cursor ke **baayen** jaata hai, to cursor theek uske baad aa jaata hai.
- `B`: backspace. Cursor ke theek **baayen** wala letter delete karo. Agar cursor shuruaat par hai, to kuch nahi hota.
- `L`: cursor ko ek letter baayen le jao. Shuruaat par kuch nahi hota.
- `R`: cursor ko ek letter daayen le jao. Ant par kuch nahi hota.

**Saari `n` commands ke baad text print karo.** Agar koi letter nahi bacha, to `EMPTY` print karo.

Text ko letters ki ek **doubly linked list** me rakho, aur cursor ke theek baayen wale node par ek pointer `cur` rakho. Chaar functions likho `insertChar(c)`, `backspace()`, `moveLeft()` aur `moveRight()` (Python aur C me: `insert_char`, `backspace`, `move_left`, `move_right`). Tum asli nodes use kar sakte ho, ya ek array pool jahan ek index pointer ka kaam karta hai.

> **Note:** Do sentinel nodes, ek pehle letter se pehle aur ek aakhri ke baad, har special case hata dete hain: text ki shuruaat bas "cur pehla sentinel hai" hai.
