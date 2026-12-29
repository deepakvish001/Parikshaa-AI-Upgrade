Tumhare program ne school ke clerk se kaha: "record 3, column `age`, galat hai". Usne sheet kholi, line 3 dekhi, aur wahan kuch galat nahi mila. Tumhara program records 0 se ginta hai aur khaali lines chhod deta hai. Clerk ko sheet ke baayin taraf row numbers aur upar letters dikhte hain.

**`cell_names(rows, first_row, first_col, faults)` likho.**

- `rows` sheet ka wo hissa hai jo reader ne tumhe diya, line by line, khaali lines ke **saath**. Har line cells ki list hai: text ya `None`. Lines ki lambai alag ho sakti hai.
- `first_row` sheet mein `rows[0]` ka row number hai. `first_col` har line ke pehle cell ka column number hai: 1 matlab `A`, 2 matlab `B`.
- Line khaali hai jab uska har cell `None` ho ya usmein spaces ke siva kuch na ho. Jis line mein koi cell hi nahi, wo bhi khaali hai.
- Pehli line jo khaali nahi hai, wo header hai. Uske baad ki jo lines khaali nahi hain, wo records hain, 0 se gine hue.
- `faults` pairs `[record, heading]` ki list hai. `heading` theek waise likha hai jaise header mein, ya `None` hai jab galti poori row ki ho.

Har fault ke liye ek text ki list return karo, usi kram mein: cell ka naam, jaise `C14`, ya poori row ke liye row number do baar, jaise `14:14`.

Column `Z` ke baad `AA`, `AB`, …, `AZ`, `BA` aate hain, aur aise hi aage.
