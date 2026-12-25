## Samasya

**Probability nikalo ki do chits, har dabbe se ek, milkar theek s banayein.**

```text
Input   Output
4 9 4   1 12
```

Dabbon se 4 · 9 = 36 jodiyan banti hain. Sirf (1,3), (2,2) aur (3,1) ka jod 4 hai, to probability 3/36 hai, yaani lowest terms me 1/12.

## Samasya samjho

- Ek outcome ek jodi hai (pehli chit, doosri chit). Saari `a * b` jodiyon ka chance barabar hai.
- Totals ka chance barabar nahi hota: beech wala total zyada jodiyon se banta hai.
- 2 se chhota ya `a + b` se bada total ho to jawab `0 1`.

> **Note:** Equally likely outcomes me probability matlab achhe outcomes bata saare outcomes.

## Hal tak pahuncho

### Example 1: do chhote dabbe

2 aur 3 chits wale dabbe lo aur total 4. Saari jodiyan (1,1), (1,2), (1,3), (2,1), (2,2), (2,3) hain: chhe. Achhi wali (1,3) aur (2,2) hain. To probability 2/6, yaani 1/3 hai.

**Kyun ye example?** Yahan sirf chaar alag totals hain, 2 se 5, phir bhi 4 ka chance 1/4 nahi hai.

### Brute force

Har jodi try karo aur total s wali gino. 10^6 chits wale dabbon me 10^12 jodiyan hain, bahut slow.

### Optimal

Pehli chit x tay karo. Doosri chit s − x hi honi chahiye. Wo tabhi hai jab 1 ≤ s − x ≤ b, aur tab wo ek jodi hai. Isliye x ko 1 se a tak chalao aur ye test paas karne wale x gino. Ginti aur a · b ko unke gcd se divide karo. a · b 10^12 tak jaata hai, to 64-bit type chahiye.

## Code likho

Input padho, `totalChance` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-two-chit-boxes-total-run]]

Time complexity O(a) hai aur extra space O(1) hai.

Aam galti: totals ko equally likely maan kar 1 bata totals ki ginti likh dena.

**Pehle tay karo ki equally likely outcomes kya hain, phir gino.**
