Post office do parcel label chhapta hai, `A` aur `B`, aur clerk chhapne se pehle unhe sudhaarta rehta hai.

**Class `Label` likho** jiske andar `StringBuilder` ho. `new Label(start)` text `start` se shuru hota hai. Positions `0` se gine jaate hain.

- `boolean add(int pos, String piece)` `piece` ko aise daalta hai ki uska pehla letter position `pos` par aaye. `pos`, `0` se length tak ho sakta hai (length matlab ant mein).
- `boolean drop(int pos)` `pos` wala letter hatata hai, `0` se length minus `1` tak.
- `void flip()` poora text ulta kar deta hai.
- `String text()` text lautata hai.

Range ke bahar `pos` par `add` aur `drop` `false` lautate hain aur kuch nahi badalte. Baaki program likha hua hai: har command ke baad wo refuse hone par `no` print karta hai, warna us label ka text, ya khaali ho to `-`.
