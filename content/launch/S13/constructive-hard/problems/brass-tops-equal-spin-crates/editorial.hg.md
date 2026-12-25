## Samasya

**2k² lattuon ko k crates me baanto jinme ginti, weight aur spin barabar ho.**

```text
Input   Output
2 1 1   1 4 6 7
        2 3 5 8
```

Pehla aadha 1, 2, 3, 4 crates 0, 1, 1, 0 me jaata hai. Doosra aadha 5, 6, 7, 8 crates 1, 0, 0, 1 me. Dono crates ka weight 18 aur spin 102 banta hai.

## Samasya samjho

- `a` aur `d` se batwara nahi badalta: `(a + dx)²` me naye jod sirf `x` aur `x²` ke hain.
- Mashhoor digit sum pattern ko `k³` numbers chahiye. Yahan sirf `2k²` hain.

> **Note:** Spins 10^16 se neeche rehte hain, par program ko unhe jodna hi nahi padta.

## Hal tak pahuncho

### Example 1: k = 3, sum 0 wala crate

Pehle aadhe me crate (i, j) = (0,0), (1,2), (2,1) leta hai. `i · j` ka jod 4 hai. Doosre aadhe me `j` ki jagah `2 - j` aata hai, to wo (0,2), (1,0), (2,1) leta hai, jod 2. Milakar 6. Crate 1 me 4 + 2 aur crate 2 me 1 + 5 hai.

**Kyun ye example?** Pehle aadhe ke jod 4, 4, 1 alag hain, aur doosra aadha theek yahi fark mitata hai.

### Brute force

Ek ek lattu ke liye crates try karo aur peeche lauto. 6 crates me 72 lattu bhi namumkin jaise hain.

### Optimal

Ek aadhe ka number `x = k · i + j` likho. Crate `(i + j) mod k` ko har `i` ek baar aur har `j` ek baar milta hai, isliye ginti aur jod barabar hain. `x² = k²i² + 2kij + j²` me sirf `i · j` ka jod crates me alag ho sakta hai. Doosre aadhe me `j` ki jagah `k - 1 - j` lo. Tab `i · j` ka har jod `S` badalkar `C - S` ho jaata hai, aur `C` sab crates ke liye ek hai. Dono aadhe milkar har jagah `C` dete hain. Doosra aadha `k²` se khiska hai, par isse sirf ginti aur jod aate hain, jo barabar hain.

## Code likho

Input padho, `equalCrates` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:brass-tops-equal-spin-crates-run]]

Time complexity O(k^2) hai aur extra space O(k^2) hai.

Aam galti: `(k - j) mod k` se mirror karna. Tab `j = 0` mirror nahi hota aur jod nahi katte.

**Jab ek block me galti bache, to doosra block theek ulti galti wala banao.**
