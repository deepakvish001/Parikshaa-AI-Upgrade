**`cell_names(rows, first_row, first_col, faults)` likho**: sheet ki har galti ko us cell ke naam mein badlo jo clerk dhoondh sake.

Tumhare program ne clerk se kaha: "record 3, column `age`, galat hai". Usne line 3 dekhi aur kuch nahi mila: program 0 se ginta hai aur khaali lines chhod deta hai.

- `rows`: sheet ka padha gaya hissa, line by line, khaali lines ke **saath**. Line cells ki list hai, har cell text ya `None`. Lines ki lambai alag ho sakti hai.
- `first_row`: sheet mein `rows[0]` ka row number.
- `first_col`: har line ke pehle cell ka column number. 1 matlab `A`, 2 matlab `B`; `Z` ke baad `AA`, `AB`, …, `AZ`, `BA` aate hain, aur aise hi aage.
- `faults`: pairs `[record, heading]` ki list. `heading` theek waise likha hai jaise header mein, ya `None` hai jab galti poori row ki ho.

Line khaali hai jab har cell `None` ho ya sirf spaces ho, ya jab usmein koi cell hi na ho. Pehli line jo khaali nahi hai, wo header hai. Uske baad ki jo lines khaali nahi hain, wo records hain, 0 se gine hue.

**Har fault ke liye ek text ki list return karo**, usi kram mein: cell ka naam, jaise `C14`, ya poori row ke liye row number do baar, jaise `14:14`.
