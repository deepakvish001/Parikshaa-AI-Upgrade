## Samasya

**Shelf khaali hone tak printer kitne offcuts uthayega, iski expected ginti nikaalo.**

```text
Input   Output
4       748683267
3 3
1 2
2 1
1 1
```

Sample 1 me chances 1, 1/2, 1/2 aur 1/4 hain, kyunki har ek ko 1, 2, 2 aur 4 offcuts cover karte hain.

## Samasya samjho

- Pick khud ko aur har us offcut ko hatata hai jo dono taraf bada nahi.
- Barabar size wale ek doosre ko cover karte hain.
- Picks ka order random hai, isliye average chahiye.

> **Note:** Shelf ko follow karne ki zaroorat nahi. Har offcut ko akele parkha ja sakta hai.

## Hal tak pahuncho

### Example 1: do bade ke neeche ek chhota offcut

9×9, 8×8 aur 2×2 lo. 8×8 ko 9×9 aur wo khud cover karta hai, to aadhe time uthta hai. 2×2 ko teeno cover karte hain, to 1/3. 9×9 hamesha uthta hai. Kul 11/6.

**Kyun ye example?** Isse dikhta hai ki sirf cover karne wale offcuts matter karte hain, wo kaise hate ye nahi.

### Brute force

Bache offcuts ke saare sets try karo. 60000 offcuts par ye bahut zyada hain.

### Optimal

Saare offcuts ka ek random order socho aur har baar shelf par bacha agla uthao. Offcut i theek tab uthta hai jab wo use cover karne wale c offcuts (khud samet) me pehla ho. Iska chance 1/c hai. Linearity se jawab 1/c ka jod hai. c ginne ke liye width bade se chhote chalo. Ek width ke saare offcuts heights wale Fenwick tree me daalo, phir poochho ki kitne kam se kam utne lambe hain.

## Code likho

Input padho, `expectedPicks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paper-offcuts-random-template-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har insert ke turant baad tree se poochhna. Same width ke baad wale offcuts chhoot jaate hain.

**Random elimination me poochho ki item apne hatane walon me pehla kab aata hai.**
