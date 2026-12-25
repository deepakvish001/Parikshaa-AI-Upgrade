## Samasya

**`k` holders ki har team ke XOR ka square jodo.**

```text
Input   Output
3 2     14
1 2 3
```

Teen teams 3, 2 aur 1 deti hain, jinke squares ka jod 14 hai.

## Samasya samjho

- XOR me bit tab set hota hai jab odd members ke paas wo ho.
- Square poore master code ka hai, akele bits ka nahi.
- Jod modulo `1000000007` print hota hai.

> **Note:** Code `Σ 2^p·bit_p` hai, to uska square `Σ 2^(p+q)·bit_p·bit_q` hai.

## Hal tak pahuncho

### Example 1: do bits

Codes 1, 2, 3, `k = 2`, aur bits 0 aur 1 lo. Bit 0 do holders ke paas hai, bit 1 bhi do ke paas, aur theek ek bit bhi do ke paas. 3 me se 2 chunne par 2 wale group ka signed jod `1 − 2 = −1` hai. To dono bits `(3 + 1 + 1 − 1) / 4 = 1` team me 1 hain, code 3 wali me.

**Kyun ye example?** Ye itna chhota hai ki teeno teams likh kar check ho jaata hai.

### Brute force

Saari teams banao aur XOR karo. 5000 holders par namumkin hai.

### Optimal

`s_p = +1` agar bit `p` even members ke paas ho, warna `−1`. Dono bits 1 tabhi hain jab `(1 − s_p)(1 − s_q) / 4` 1 ho. Kholne par `1`, `s_p`, `s_q` aur `s_p·s_q` milte hain. Dono bits wale members dono signs badalte hain, jo cancel ho jaata hai, to `s_p·s_q` un holders ka sign hai jinke paas theek ek bit hai. `m` holders ke group ke liye signs ka jod `Σ (−1)^j·C(m, j)·C(n−m, k−j)` hai. Alag `m` zyada se zyada 465 hain, har ek `O(n)` ka.

## Code likho

Input padho, `totalSquares` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:locker-code-xor-squared-all-te-run]]

Time complexity O(B^2 · n), B = 30 bits hai aur extra space O(n) hai.

Aam galti: do bits ki ginti ko aise guna karna jaise wo ek dusre par depend na karte hon.

**Do parity ka product phir ek parity hai, un items ki jahan dono alag hain.**
