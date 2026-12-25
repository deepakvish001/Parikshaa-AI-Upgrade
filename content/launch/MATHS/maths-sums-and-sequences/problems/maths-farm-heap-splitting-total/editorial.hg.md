## Samasya

**`l` se `r` tak har heap size ke minutes `E(m)` jodo, modulo `1000000007`.**

```text
Input   Output
2       27
1 5     5
3 3
```

Size 1 se 5 ke minutes 0, 2, 5, 8 aur 12 hain, to pehla jawab 27 hai. Doosra `E(3) = 5` hai.

## Samasya samjho

- `E(m)` me us dher aur usse bane har chhote dher ka tolna ginta hai.
- Range me `10^15` sizes ho sakte hain.
- Sirf `1000000007` se bacha remainder print hota hai.

> **Note:** Logarithm floating point se mat lo; integers me powers of two se compare karo.

## Hal tak pahuncho

### Example 1: size chaar se chhe

`E(4) = 4*3 - 4 = 8`. 5 aur 6 ke liye `L = 3`, to `E(m) = 4m - 8`, yaani 12 aur 16. 5 se 6 ka block `4*(5+6)*2/2 - 8*2 = 28` hai. 8 ke saath sum 36.

**Kyun ye example?** Ye range ek power of two ko paar karta hai, jahan formula badalta hai.

### Brute force

`r` tak har `E(m)` hisson se nikalo. `r = 10^15` ke liye na time hai na memory.

### Optimal

Claim: `2^(L-1) < m ≤ 2^L` ho to `E(m) = m(L+1) - 2^L`. `m = 1` par sahi hai. Bade `m` par dono halves `2^(L-2)` aur `2^(L-1)` ke beech hote hain, jahan `L-1` wala formula neeche ke end par bhi sahi value deta hai. To `E(m) = m + mL - 2*2^(L-1)`, jo claim hai. Ab same `L` wale sizes ka har block arithmetic series hai. `r` tak ke blocks jodo, phir `l-1` tak ke ghatao. Modulus se pehle even factor ko aadha karo, aur aakhri remainder se pehle modulus jodo.

## Code likho

Input padho, `totalMinutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-farm-heap-splitting-tota-run]]

Time complexity O(log r) per question hai aur extra space O(1) hai.

Aam galti: bade numbers ko reduce karne se pehle guna karna, ya modulus ke baad 2 se divide karna.

**Halving wali recurrence ka closed form aksar powers of two ke beech linear hota hai.**
