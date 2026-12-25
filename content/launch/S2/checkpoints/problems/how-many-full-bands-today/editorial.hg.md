## Samasya

**Students se instruments ke kitne poore set bante hain, wo nikaalo.**

```text
Input           Output
7 3             2
1 2 3 1 2 1 3
```

Instrument 1 ke 3 players, instrument 2 ke 2 aur instrument 3 ke 2 hain. Sabse chhota 2 hai, to 2 band bajte hain.

## Samasya samjho

- `p[i]` instrument number hai, to use index bana sakte ho.
- Har band har instrument ka ek player leta hai.
- Jis instrument ko koi nahi bajata, wo jawab 0 bana deta hai.

> **Note:** 1 se `m` tak saare numbers dekho, sirf list me aaye numbers nahi.

## Hal tak pahuncho

### Example 1: do instruments

m = 2 aur players 2, 2, 1, 2 lo. Instrument 1 ka 1 player aur instrument 2 ke 3 hain. Sirf 1 band poora ban sakta hai.

**Kyun ye example?** Counts bahut alag hain, to students ko m se divide karne par galat jawab 2 aata hai.

### Brute force

Har instrument ke liye poori list padh kar players gino. m = 100 aur 100000 students par ye 10 million checks hain.

### Optimal

m + 1 size ka array rakho. Har student ke liye index `p[i]` par 1 jodo. Phir index 1 se m tak sabse chhoti value nikaalo.

## Code likho

Input padho, `fullBands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:how-many-full-bands-today-run]]

Time complexity O(n + m) hai aur extra space O(m) hai.

Aam galti: minimum me index 0 bhi le lena. Wo hamesha 0 hai, to har baar jawab 0 aata hai.

**Jis team ko har cheez ka ek chahiye, use sabse kam wali cheez rokti hai.**
