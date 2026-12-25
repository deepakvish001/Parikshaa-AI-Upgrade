## Samasya

**Prime `p` se chhote wo saare `x` dhoondo jinke liye `a·x² + b·x + c`, `p` se divisible ho.**

```text
Input     Output
5         2 2 5
1 0 3 7   0
1 0 1 7   1 3
1 1 2 7   1 2
0 2 1 5   -1
0 0 0 3
```

Pehle case me `x² + 3`, 7 ka multiple hona chahiye. To `x²` ka remainder 4 hai, yani `x` 2 ya 5.

## Samasya samjho

- `D` modulo `p` quadratic residue hai jab kisi `y²` ka remainder `D` ho.
- Prime modulus me quadratic ke zyada se zyada do roots hote hain, jab tak saare coefficients 0 na hon.
- `-1` ka matlab saare tokens.

> **Note:** `p` 10^9 tak hai aur 500 cases, to har token try karna bahut slow hai.

## Hal tak pahuncho

### Example 1: square poora karna

`2x² + 3x + 1` modulo 11 lo. Discriminant `9 - 8 = 1` hai, roots `y = 1` aur `y = 10`. Ab `4x + 3 = y`. 4 ka inverse modulo 11 me 3 hai, to `x = (1 - 3)·3 = 5` ya `x = (10 - 3)·3 = 10`. Jawab `2 5 10`.

**Kyun ye example?** School wala formula remainders me bhi chalta hai, jahan divide karna matlab inverse se multiply karna.

### Brute force

0 se `p - 1` tak har `x` rule me daalo. Saare cases me 5·10^11 tak try.

### Optimal

`p = 2` me dono token try karo, aur `a = 0` ko linear rule maano. Warna `y = 2ax + b`, to `y² = D = b² - 4ac`. `D = 0` par ek root. Euler test `D^((p-1)/2) = 1` batata hai ki `D` residue hai. Root Tonelli-Shanks se: `p - 1 = q·2^s` likho, `r = D^((q+1)/2)` aur `t = D^q` se shuru karo, to `r² = D·t`. Jab tak `t` 1 nahi, ek non-residue ki sahi power se multiply karo, jisse `t` ka order ghatta hai.

## Code likho

Input padho, `freeTokens` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mess-token-square-rule-r-run]]

Time complexity O(t · log^2 p) hai aur extra space O(1) hai.

Aam galti: har prime ke liye `D^((p+1)/4)` lagana. Wo root tabhi hai jab `p` modulo 4 me 3 ho.

**Quadratic ko ek square root tak lao, phir chhote cases sambhalo.**
