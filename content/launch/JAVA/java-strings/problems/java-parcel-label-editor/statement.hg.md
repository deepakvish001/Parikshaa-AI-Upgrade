**Class `Label` likho**, `StringBuilder` wala ek badalne layak text. `new Label(start)` `start` se shuru hota hai. Positions `0` se gine jaate hain.

- `boolean add(int pos, String piece)` `piece` ka pehla letter `pos` par rakhta hai, `0` se length tak (length matlab ant mein).
- `boolean drop(int pos)` `pos` wala letter hatata hai, `0` se length minus `1` tak.
- `void flip()` poora text ulta karta hai.
- `String text()` text lautata hai.

Range ke bahar `pos` par `add` aur `drop` `false` lautate hain aur kuch nahi badalte.

Diya hua program do labels, `A` aur `B`, use karta hai. Har command ke baad refuse hone par `no`, warna us label ka text, ya khaali ho to `-` print karta hai.
