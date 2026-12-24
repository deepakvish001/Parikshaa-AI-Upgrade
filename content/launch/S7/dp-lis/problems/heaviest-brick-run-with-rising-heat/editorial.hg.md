## Samasya

**Queue ke kram me strictly badhti garmi wale orders lo taaki total eentein sabse zyada hon.**

```text
Input     Output
4         11
3 5 8 4
2 2 1 9
```

Teen orders 3, 5, 8 me 2 + 2 + 1 = 5 eentein hain. Garmi 3 aur 4 wale do orders me 11 hain, to yahan kam orders behtar hain.

## Samasya samjho

- `h[i]` order `i` ki garmi hai aur `b[i]` uski eentein.
- Liye gaye orders queue ka kram rakhte hain.
- Score eenton ka jod hai, orders ki ginti nahi.

> **Note:** Total 32 bit se bada ho sakta hai, to 64 bit type lo.

## Hal tak pahuncho

### Example 1: beech me ek bada order

Garmi 2, 6, 4, 7 aur eentein 1, 2, 10, 3. Har order par khatam best total 1, 3, 11, 14 hain. Jawab 14.

**Kyun ye example?** Garmi 6 aur 4 wale orders dono nahi aa sakte, aur bada wala chunna padta hai.

### Brute force

Orders ka har set try karke check karo ki garmi badhti hai. 2000 orders par set bahut zyada hain.

### Optimal

Har order ko aakhri liya order maano. Usse pehle kam garmi wale pehle orders ki best chain aati hai. Usme apni eentein jodo. In sab totals me sabse bada rakho. Do loops karib 2 million checks karte hain.

## Code likho

Input padho, `mostBricks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heaviest-brick-run-with-rising-run]]

Time complexity O(n^2) hai aur extra space O(n) hai.

Aam galti: sabse lambi chain nikaal kar uski eentein jodna. Bade orders wali chhoti chain behtar ho sakti hai.

**Chain ke saath judne wale kisi bhi score ke liye yahi table chalti hai.**
