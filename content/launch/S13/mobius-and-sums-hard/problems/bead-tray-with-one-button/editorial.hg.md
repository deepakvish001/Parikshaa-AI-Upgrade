## Samasya

**`k` rangon me `m` beads ke patterns gino, jahan button dabane se jude patterns ek hi maane jaate hain.**

```text
Input   Output
7 3 2   28
```

Slot 0 wahin rehta hai, aur baaki chhe slots ek cycle banate hain. 2 rangon me chhe beads ki ring ke 14 roop hain, aur slot 0 use double karke 28 banata hai.

## Samasya samjho

- Button slots ka ek fixed shuffle hai, isliye slots cycles me bant jaate hain.
- `R` baar dabane par sab wapas aa jaata hai, jahan `R` `g` ka order modulo `m` hai.
- `R` `10^9` ke kareeb ho sakta hai, aur patterns ki ginti usse bahut badi hai.

> **Note:** Alag cycles ki length alag ho sakti hai, aur sab ek saath hilte hain.

## Hal tak pahuncho

### Example 1: aath slots, multiplier 3

`m = 8` aur `g = 3` par slots 0 aur 4 wahin rehte hain. Pairs (1, 3), (2, 6) aur (5, 7) badalte hain. To `R = 2`, aur length 1 ke 2 cycles aur length 2 ke 3 cycles hain. `k = 2` par zero press 256 patterns ko waise hi rakhta hai aur ek press 32 ko. Jawab 288 / 2 = 144.

**Kyun ye example?** Yahan slots 1, 3, 5, 7 ka order 2 hai, 4 nahi.

### Brute force

`k^m` me se har pattern par button dabao. Ye 30 slots par hi fail ho jaata hai.

### Optimal

`t = 0, ..., R - 1` par na badalne wale patterns ki ginti ka average lo. `m / gcd(x, m) = d` wale `φ(d)` slots `r` length ke cycles par hain, jahan `r` `g` ka order modulo `d` hai. `t` press ke baad aisa cycle `gcd(r, t)` cycles me tootta hai. `r` `R` ko divide karta hai, isliye sirf `e = gcd(t, R)` matter karta hai, aur `t` ki `φ(R / e)` values me wo same hai. To `R` ke divisors par loop chalao. Prime powers ke orders `φ` se primes divide karke nikaalo, aur unhe lcm se jodo.

## Code likho

Input padho, `countPatterns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-tray-with-one-button-run]]

Time complexity O(√m + D(m) · D(R)), D counts divisors hai aur extra space O(D(m) + D(R)) hai.

Aam galti: `p²` ke modulo order ko `p` ke modulo order ka `p` guna maan lena. `g = 18` ke saath 7 aur 49 dono par order 3 hai.

**Shuffle ko cycle lengths me badlo, phir poore order ke saath gcd par average lo.**
