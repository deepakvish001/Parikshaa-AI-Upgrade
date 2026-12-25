## Samasya

**Har nishaan ke liye `n` press wale wo sequences gino jo wahan khatam hote hain.**

```text
Input     Output
3 0 5 2   11 11 10
0 1
1 0
```

2 buttons se 32 sequences hain, jo 11, 11 aur 10 me bante hain.

## Samasya samjho

- Ghumao `d` jodta hai; palto position ko `d` me se ghatata hai.
- `n` 10^18 ho sakta hai, to press simulate nahi kar sakte.
- `m = 500` par `m` size ki matrix ka cube bahut mehenga hai.

> **Note:** Ghumao phir palto bhi ek palto hi hai. Saare asar `x + j` ya `j - x` hain.

## Hal tak pahuncho

### Example 1: 4 nishaan wali ghadi

0 se ghumao 1 dabao, phir palto 0: sui 1 par, phir 3 par jaati hai. Ye ek palto 3 jaisa hi hai.

**Kyun ye example?** Isse dikhta hai ki do press ek hi button jaisa kaam karte hain.

### Brute force

Har nishaan ki ginti rakho aur ek-ek press chalao. Ye `O(n·m·b)` hai.

### Optimal

`turn[j]` un sequences ki ginti hai jo `x + j` karte hain, aur `mirror[j]` unki jo `j - x` karte hain. Block A phir block B jodo: ghumao phir ghumao numbers jodta hai; palto phir ghumao bhi jod wala palto deta hai; ghumao `i` phir palto `j` se palto `j - i` milta hai; do palto se ghumao `j - i`. Har niyam ek cyclic convolution hai, jahan minus hai wahan array ulti karke. `n` ke har bit ke liye block double karo, aur bit 1 ho to use sui ki ginti par lagao. Kul `O(m² log n)`.

## Code likho

Input padho, `handCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:clock-hand-turn-and-mirror-but-run]]

Time complexity O(b + m² · log n) hai aur extra space O(m) hai.

Aam galti: har jodi ke numbers jodna, jaise palto kuch ulta hi nahi karta.

**Badi matrix banane se pehle dekho ki alag asar asal me kitne kam hain.**
