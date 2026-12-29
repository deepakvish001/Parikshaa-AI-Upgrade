Binary tree ke har ghar ke liye preorder me uske theek baad aane wala ghar batao.

- Shuruaat ghar `1` se hai. Kisi ghar se ek gali **left** wale ghar tak aur ek **right** wale ghar tak ja sakti hai.
- Order: pehle ghar, phir uski left side ke **saare** ghar, phir right side ke saare ghar.

**Har ghar ke liye theek baad wala ghar batao.** Aakhri ghar ke liye jawab `0` hai.

Function `nextHouses(n, left, right)` likho (Python aur C me: `next_houses`). `left[h]` aur `right[h]` ghar `h` ke aage wale ghar hain, ya `0` agar koi nahi.
