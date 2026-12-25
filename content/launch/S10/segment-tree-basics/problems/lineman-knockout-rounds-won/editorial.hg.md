## Samasya

**Place p wale lineman ke liye gino ki abhi knockout ho to wo kitne match jeetega.**

```text
Input     Output
4 3       1
6 2 5 1   2
2 3 0     0
2 1 0
2 2 0
```

Places 1 aur 2 ka block maximum 6 hai, aur places 3 aur 4 ka 5. Place 3 pehle 1 ko haraata hai, phir maximum 6 wale block se milkar haarta hai, to 1 match jeetta hai.

## Samasya samjho

- Type 1 event ek score badalta hai. Type 2 event sirf poochta hai.
- Round `r` ke baad `2^r` places ke har block se ek lineman bachta hai.
- Round `r` ka opponent padosi block ka winner hota hai.

> **Note:** Match koi score nahi badalte, isliye kisi block ke winner ka score bas us block ka sabse bada score hota hai.

## Hal tak pahuncho

### Example 1: aath places

Scores 4, 7, 2, 2, 9, 1, 3, 3 lo aur place 2 ke baare me poocho. Wo 4 ko haraata hai. Agla opponent places 3 aur 4 se aata hai, maximum 2, to wo phir jeetta hai. Phir places 5 se 8 ka maximum 9 hai, jo 7 se bada hai. Jawab 2 hai.

**Kyun ye example?** Isme do jeet aur phir haar hai, to dikhta hai ki walk kahan rukni chahiye.

### Brute force

Har sawaal par poora contest khelo. Har baar karib n matches hote hain, aur 16384 places par 20000 sawaal matlab 30 crore se zyada matches.

### Optimal

Doosre block ke andar ke matches nahi chahiye, sirf uska maximum chahiye. Har block ka maximum `2n` size ke tree me rakho. `p` ke leaf se shuru karo. `v ^ 1` sibling block hai. Uska maximum `p` ke score se bada ho to ruko. Barabar ho aur `p` right child me ho (`v` odd hai) to bhi ruko. Warna ek jeet jodo aur parent par jao. Score change sirf ek path ke blocks update karta hai.

## Code likho

Input padho, `roundsWon` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lineman-knockout-rounds-won-run]]

Time complexity O(n + q log n) hai aur extra space O(n) hai.

Aam galti: barabar scores ko dono sides par ek jaisa maanna. Left wala aage jaata hai, isliye side matter karti hai.

**Jab doosre half ka sirf maximum chahiye, to leaf se root tak ek walk jawab de deti hai.**
