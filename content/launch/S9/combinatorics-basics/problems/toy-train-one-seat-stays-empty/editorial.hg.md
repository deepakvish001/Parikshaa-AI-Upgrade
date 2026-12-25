## Samasya

**Wo pasand-lists gino jo saare bachchon ko bithayein aur seat `x` khaali chhodein.**

```text
Input   Output
9 5 5   20000
```

Seat `5`, `9` seats ko `4` aur `4` me baantti hai. Aage `1` bachcha ho to `5 · 4 · 125 = 2500` lists hain, aur baaki splits `7500, 7500, 2500` dete hain.

## Samasya samjho

- List har bachche ki ek pasandida seat batati hai, ticket ke kram me.
- Bachche sirf aage chalte hain, to khaali seat ko koi paar nahi karta.
- `c ≥ s` ho to koi seat khaali nahi reh sakti.

> **Note:** Seat `x` aakhir me khaali hai to pehle ki seat pasand karne wale kisi ne use paar nahi kiya, aur use pasand karne wala koi nahi.

## Hal tak pahuncho

### Example 1: sirf aage wala hissa

`3` seats aur `2` bachche lo, aur chaho ki dono baithein. Chauthi seat jodo aur sire mila do. Saari `16` lists dono ko bithati hain aur `4` me se `2` seats khaali chhodti hain. Ghera ghumane se extra seat `16 · 2 / 4 = 8` lists me khaali hai. Wahi seedhi train ki sahi lists hain.

**Kyun ye example?** Yahi asli baat hai: seat `x` ke dono taraf aisi hi chhoti trains hain.

### Brute force

Saari `s^c` lists aazmao. `10` seats aur `8` bachche hi `10^8` de dete hain.

### Optimal

Seat `x` khaali ka matlab: `j` bachche usse pehle ki seats pasand karte hain, `c - j` baad ki, aur har group apni taraf sama jaata hai. Dono taraf ek doosre ko nahi chhooti. Aage wala group `C(c, j)` tareekon se chuno. `L` seats aur `k ≤ L` bachchon wali taraf ki `(L+1-k)(L+1)^(k-1)` sahi lists hain, upar wale ghere se, aur `k = 0` par `1`. Har `j` par jahan `j ≤ x-1` aur `c-j ≤ s-x` ho, guna jodo.

## Code likho

Input padho, `countLists` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:toy-train-one-seat-stays-empty-run]]

Time complexity O(c · log s) hai aur extra space O(c) hai.

Aam galti: `j` ko kisi taraf ki seats se aage jaane dena, jahan formula bakwaas deta hai.

**Overflow na hone wali qataar ginne ke liye ek seat jodo aur gol bana do.**
