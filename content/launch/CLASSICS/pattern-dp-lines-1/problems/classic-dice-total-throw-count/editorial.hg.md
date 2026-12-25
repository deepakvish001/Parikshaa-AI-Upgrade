## Samasya

**k faces wale n dice ke wo throws gino jinka total t hai.**

```text
Input   Output
2 4 5   4
```

Chaar faces ke do dice me pehla die 1 se 4 kuch bhi ho sakta hai aur doosra phir tay ho jaata hai, to 4 throws hain.

## Samasya samjho

- Har die `1` se `k` tak koi number dikhata hai.
- Dice alag hain, to order matter karta hai.
- Jo total ban hi nahi sakta uske 0 throws hain.

> **Note:** Throws ki ginti k ki power n hai, list karne ke liye bahut zyada.

## Hal tak pahuncho

### Example 1: teen sikke jaise dice

2 faces ke 3 dice aur target 4 lo. Ek die ke baad total 1 aur 2 ka ek-ek tareeka hai. Do ke baad total 2, 3, 4 ke 1, 2, 1. Teen ke baad total 4 me 3 aur 2 ke tareeke judte hain, yani 2 + 1 = 3.

**Kyun ye example?** Har nayi row sirf pichhli row se banti hai, yahi poora idea hai.

### Brute force

Har throw try karo aur numbers jodo. Ye k ki power n throws hain, thode se dice ke baad namumkin.

### Optimal

`ways[d][s]` ko `d` dice se total `s` ke throws maano. Aakhri die koi face `f` dikhata hai, to `ways[d][s]`, `f` = 1 se `k` tak `ways[d-1][s-f]` ka jod hai. Saare faces try karna `n · t · k` hai, yahan karib 2.5 billion. Ye cells padosi hain, to `s` ke right badhte hue unka jod rakho: `prev[s-1]` jodo, aur `prev[s-k-1]` ho to ghatao. Sirf do rows chahiye.

## Code likho

Input padho, `countThrows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-dice-total-throw-count-run]]

Time complexity O(n · t) hai aur extra space O(t) hai.

Aam galti: running sum ko 32-bit number me rakhna. Usme 1000 tak badi values hoti hain.

**Jab har cell purani row ke padosiyon ka jod ho, to window khiskao.**
