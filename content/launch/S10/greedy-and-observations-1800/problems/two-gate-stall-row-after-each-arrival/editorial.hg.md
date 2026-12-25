## Samasya

**Har arrival ke baad maujood stalls ke saare orders me sabse chhota total walk print karo.**

```text
Input   Output
3       0
2 3 1   3
1 4 0   9
3 1 5
```

Ek stall me walk zero. Do stalls me order 2, 1 ka kharch 3 hai, aur teen me order 2, 1, 3 ka kharch 9.

## Samasya samjho

- Left gate wala grahak apne stall se pehle wale stalls ki chaudai chalta hai.
- Right gate wala grahak baad wale stalls ki chaudai chalta hai.
- Har arrival ke baad line dobara lagayi ja sakti hai.

> **Note:** Kharch pairs ka sum hai, to naya stall sirf pairs jodta hai aur purane stalls ka best order nahi badalta.

## Hal tak pahuncho

### Example 1: do stall aur ek swap

Stall P: w 2, a 6, b 0. Stall Q: w 1, a 1, b 0. P pehle ho to Q ka 1 grahak 2 chalta hai. Q pehle ho to P ke 6 grahak 1-1 chalte hain, yaani 6. P pehle: keys 6/2 = 3 aur 1/1 = 1.

**Kyun ye example?** Isse dikhta hai ki grahak ki ginti ke saath chaudai bhi matter karti hai.

### Brute force

Har arrival ke baad har order aazmao. Ye factorial kaam hai, aur saare pairs dobara ginna bhi 100 crore se zyada steps hai.

### Optimal

Padosi i aur j compare karo. Sirf unka pair badalta hai: i pehle ho to kharch `a_j w_i + b_i w_j`. To i pehle hona chahiye jab `(a_i - b_i) / w_i` bada ho. Best line is key se sorted hai, aur naye stall usme apni jagah aa jaate hain. Naya stall x deta hai: `a_x` guna aage ki chaudai, `w_x` guna aage wala `b`, `b_x` guna peeche ki chaudai aur `w_x` guna peeche wala `a`. Key ranks par teen Fenwick trees ye sums dete hain.

## Code likho

Input padho, `rowCosts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-gate-stall-row-after-each-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: `a / w` se sort karna aur doosre gate ke grahak bhool jaana, ya running total ki jagah sirf badlaav print karna.

**Padosi badal kar order dhoondho, phir naye pairs Fenwick tree se gino.**
