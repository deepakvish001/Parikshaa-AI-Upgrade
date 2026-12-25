## Samasya

**Theek k members ko finance me rakho taaki kamzor committee jitni ho sake mazboot ho.**

```text
Input   Output
4 2     9
5 1
4 2
1 6
2 5
```

Member 1 aur 2 se finance 9, member 3 aur 4 se rules 11, to kamzor 9 hai.

## Samasya samjho

- Har member sirf ek committee me ginta hai.
- Member ka har committee ke liye alag number hai.
- Khaali committee ho to jawab 0 hai.

> **Note:** Numbers 10^9 tak hain, to sums par table nahi ban sakti.

## Hal tak pahuncho

### Example 1: do members

Members (8, 2) aur (3, 7), k = 1: pehla finance me to 8 aur 7, yaani 7. Ulta karo to 3 aur 2, yaani 2. Jawab 7.

**Kyun ye example?** Isse dikhta hai ki best split dono sums ko balance karta hai.

### Brute force

k members ke saare sets aazmao. 34 members aur k = 17 me 2.3 billion se zyada sets hain.

### Optimal

Members ko do aadhon me baanto aur har ek ke saare 2^17 chunav banao. Pehle chunav ke sums (x, y) aur doosre ke (X, Y) se finance x + X aur rules y + Y hote hain. Finance chhota tab hai jab X - Y ≤ y - x. To zaroori size wale doosre chunav ko X - Y se sort karo: split ke baayein sabse bada X, daayein sabse bada Y. Prefix aur suffix maximum aur ek binary search kaafi hai.

## Code likho

Input padho, `weakerCommittee` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-committees-exact-split-wea-run]]

Time complexity O(2^(n/2) · n) hai aur extra space O(2^(n/2)) hai.

Aam galti: sirf wo case sambhaalna jisme finance chhoti committee hai.

**Jab jawab do sums ka min ho, to unke farak se sort karke tay karo ki min kaunsa hai.**
