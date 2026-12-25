## Samasya

**`n` jagah aur `k` letters ki rings gino, jahan ghumana aur saare letters shift karna wahi message deta hai.**

```text
Input   Output
2       2
3 2     8
4 3
```

`n = 3`, `k = 2` par 8 rings 2 parivaar banati hain: do ek jaisi rings, aur baaki chhe.

## Samasya samjho

- Ek move `r` se ghumana aur saath me `c` se shift karna hai. `n·k` moves hain.
- Parivaaron ki ginti un rings ka average hai jinhe ek move nahi badalta.
- Jawab ek prime modulo maanga hai, aur `n·k` kabhi uska multiple nahi, to divide kar sakte hain.

> **Note:** Shift parivaaron par khulkar kaam nahi karta, to ghumne wali rings ki seedhi ginti ko `k` se divide karna galat hai.

## Hal tak pahuncho

### Example 1: chaar jagah, do letters

`n = 4`, `k = 2` lo. Bina ghumaye aur bina shift: 16 rings. Aadhe chakkar me length 2 ke cycles hain: dono shifts chalte hain, har ek 4 rings. Do chauthai chakkar me length 4 ke cycles hain: dono shifts chalte hain, har ek 2 rings. Sum 16 + 8 + 8 = 32, aur 32 / 8 = 4.

**Kyun ye example?** Yahan ghumane ke baad 1 ka shift kuch rings ko nahi badalta, jo seedha division chhod deta.

### Brute force

Saari `k^n` rings banao aur poore parivaar mark karo. Ye sirf bahut chhote `n` aur `k` par chalta hai.

### Optimal

`r` se ghumane par jagahein length `L` ke `n/L` cycles me bant jaati hain. Ek cycle ka chakkar lagane par letter `L·c` badalta hai, to `L·c`, `k` ka multiple hona chahiye. Ye `gcd(L, k)` shifts ke liye sach hai. Har ek `k^(n/L)` rings bachata hai, kyunki har cycle ka ek letter free hai. Theek `φ(L)` turns ki cycle length `L` hai. To `n` ke divisors par `φ(L) · gcd(L, k) · k^(n/L)` jodo, aur `n·k` se divide karo.

## Code likho

Input padho, `ringCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:paper-rings-with-shifted-lette-run]]

Time complexity O(√n + d(n) · log n) a case, d(n) is the number of divisors hai aur extra space O(d(n)) hai.

Aam galti: har turn ke liye ek hi `gcd(n, k)` lena. Har turn ki apni cycle length hai.

**Do tarah ke moves hon to moves ki har jodi ke liye na badalne wali cheezein gino, har tarah ko alag alag nahi.**
