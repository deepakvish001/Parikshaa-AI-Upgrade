## Samasya

**Wo gateway plans gino jinke blocks ki lambai allowed ho aur padosi se kabhi na mile.**

```text
Input     Output
4 2 1 3   6
```

4 payments me lambaiyan (2,2) aur (1,1,2) mana hain kyunki saath wale blocks barabar hain. Teen lists bachti hain, har ek se 2 plans.

## Samasya samjho

- Block jitna lamba ho sake utna hota hai, to agla block alag gateway leta hai.
- Sirf saath wale blocks ki lambai alag honi chahiye. Door wale barabar ho sakte hain.
- Jawab modulo 1000000007 liya jaata hai.

> **Note:** Naya block `k − 1` gateways me se chunta hai, par pehla block `k` me se.

## Hal tak pahuncho

### Example 1: sirf do lambaiyan

`n = 5`, `k = 2`, `lo = 1`, `hi = 2` lo. Lambaiyan 1 aur 2 ke beech badalni chahiye, to list sirf (2,1,2) hai, kyunki (1,2,1) me 4 hi payments hain. Is list se 2 plans bante hain.

**Kyun ye example?** Isse dikhta hai ki lambai wala niyam lagbhag sab kuch hata deta hai.

### Brute force

Saare `k^n` plans banakar har ek check karo. Ye sirf chhote `n` par chalta hai.

### Optimal

`ways[i][len]` un plans ko gine jo `i` payments ke hain aur aakhri block `len` ka hai, aur `total[i]` unka jod hai. `len = i` ho to `k` plans hain. Warna pehle hisse me `i − len` payments hain aur wo `len` ke alawa kisi bhi lambai par khatam ho sakta hai: `total[i − len] − ways[i − len][len]`. Ise `k − 1` se gunaa karo. Har state constant time leti hai, to poori table karib `n²` steps.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:payment-blocks-never-equal-nei-run]]

Time complexity O(n · (hi − lo + 1)) hai aur extra space O(n^2) hai.

Aam galti: Har state ke liye saari pichhli lambaiyon par loop, jo cubic hai. Aur ghatane ke baad modulus jodna bhoolna.

**Ek pichhla option mana karna ho to total lo aur wo option ghata do.**
