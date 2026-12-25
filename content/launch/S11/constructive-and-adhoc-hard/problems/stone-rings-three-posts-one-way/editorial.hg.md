## Samasya

**Arrangement `s` ko arrangement `t` banane ke liye sabse kam ek-disha moves batao.**

```text
Input   Output
1       4
ABCA
CCCB
```

Chhalla 4 sabse bada galat chhalla hai, aur wo ek baar chalta hai. Chhalle 1 se 3 tak 3 moves me khambe C par jama hote hain aur tab `t` ke hisaab se sahi hain, to jawab 4 hai.

## Samasya samjho

- `s_i` aur `t_i` chhalle `i` ke khambe hain.
- Khambe sirf A, B, C, A ke kram me paar hote hain.
- Ginti exact hai; sirf print karte waqt remainder lete hain.

> **Note:** Moves ek hi disha me hain, isliye tower ko ek kadam aur do kadam le jaane ka kharch alag hai.

## Hal tak pahuncho

### Example 1: sabse bade chhalle ko do moves chahiye

`s = AA` aur `t = CC` lo. Chhalle 2 ko A se B aur B se C jaana hai. Pehle chhalla 1 C par (2 moves), chhalla 2 B par, chhalla 1 A par, chhalla 2 C par, aur chhalla 1 C par (2 moves). Kul 7 moves.

**Kyun ye example?** Isse dikhta hai ki chhote tower ko beech me dobara hilana padta hai.

### Brute force

Saari arrangements breadth first dhoondo. Wo `3^n` hain, to ye karib 15 chhallon par ruk jata hai.

### Optimal

`one[m]` aur `two[m]`, `m` chhallon ke tower ko ek aur do kadam le jaane ki moves hain: `one[m] = 2·two[m−1] + 1` aur `two[m] = 2·two[m−1] + one[m−1] + 2`. Khambe `p` par ikattha karne ke liye sabse bade chhalle se neeche chalo: jo pehle se `p` par hai use chhodo, warna uski moves aur tower ka kharch jodo, aur ab chhote chhallon ko us chhalle se do kadam aage wala khamba chahiye. Sabse bade alag chhalle ke liye `s` ko ikattha karo, use chalao, do moves chahiye to tower ek baar aur le jao, phir phailao. Ulta phailana mirrored gole me ikattha karna hai.

## Code likho

Input padho, `ringMoves` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:stone-rings-three-posts-one-wa-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: phailane wale hisse me wahi disha lagana.

**Sabse bada hissa pehle suljhao; usse chhota sab kuch apne aap tay ho jata hai.**
