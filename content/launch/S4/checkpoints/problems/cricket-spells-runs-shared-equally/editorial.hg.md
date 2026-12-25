## Samasya

**Kam se kam L overs wale wo stretches gino jinka total k se divisible ho.**

```text
Input         Output
6 5 2         5
4 1 5 3 2 7
```

Paanch pasand wale spells barabar prefix remainders ki un jodiyon se aate hain jinme kam se kam 2 overs ka fasla hai. 5 runs wala akela over chhoot jaata hai.

## Samasya samjho

- Overs `i+1` se `j` wale spell ka total `P[j] - P[i]` hai.
- Wo `k` se tabhi divisible hai jab `P[i]` aur `P[j]` ka remainder same ho.
- Length ka niyam `i ≤ j - L` hai.

> **Note:** Spells ki ginti karib 5 billion tak ja sakti hai, to 64-bit number chahiye.

## Hal tak pahuncho

### Example 1: chaar chhote overs

Runs 1, 2, 3, 3 lo, k = 3 aur L = 2. Prefix remainders 0, 1, 0, 0, 0 hain. Kam se kam 2 door barabar remainders ki jodiyan (0,2), (0,3), (0,4) aur (2,4) hain. Jawab 4 hai.

**Kyun ye example?** Isse dikhta hai ki padosi barabar remainders chhoot jaate hain kyunki unka spell sirf ek over ka hai.

### Brute force

Har pehle aur aakhri over ko aazmao. 100000 overs ke liye ye karib 5 billion spells hain.

### Optimal

Saare prefix remainders rakho. End `j` ko `L` se `n` tak chalao. Ginne se pehle prefix `j - L` ka remainder count table me jodo, taaki table me sirf kaafi door wale starts hon. Phir `pre[j]` ki ginti jawab me jodo.

## Code likho

Input padho, `evenSpells` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cricket-spells-runs-shared-equ-run]]

Time complexity O(n + k) hai aur extra space O(n + k) hai.

Aam galti: prefix `j` ko turant table me jodna. Tab `L` se chhote spells bhi gin liye jaate hain.

**Length ka niyam bas start ke table me aane ko der karta hai.**
