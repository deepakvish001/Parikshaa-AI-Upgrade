School ki computer lab me Meera ma'am board par ek chhota sa recursive function likhti hain:

```text
walk(n):
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

`walk(0)` aur `walk(1)` koi call nahi karte. `n ≥ 2` ke liye, `walk(n)` pehle `walk(n - 1)` ko bulata hai, aur sirf jab wo poori call khatam ho jaaye, tab `walk(n - 2)` ko bulata hai.

Phir wo `walk(4)` ka call tree banati hain aur calls ko **us kram me number deti hain jisme wo shuru hoti hain**, sabse pehle root:

```text
call:      1  2  3  4  5  6  7  8  9
argument:  4  3  2  1  0  1  2  1  0
```

To call 1 khud `walk(4)` hai, call 2 `walk(3)` hai, call 5 ek `walk(0)` hai aur call 7 doosra `walk(2)` hai.

"Ab `walk(85)` ka tree," wo kehti hain, "aur mujhe call number 600000000000000000 ka argument batao." Wo tree koi nahi bana sakta: usme `8 · 10^17` se zyada calls hain.

Tumhe `t` sawaal milte hain. **Har jodi `n`, `k` ke liye `walk(n)` ke call tree me call number `k` ka argument print karo.**

Ek function `kthCall(n, k)` likho (Python aur C me: `kth_call`). Maan lo `size(m)` un calls ki ginti hai jo `walk(m)` karta hai, khud ko milakar: `size(0) = size(1) = 1` aur `size(m) = 1 + size(m - 1) + size(m - 2)`. Pehle ye sizes nikaal lo. Tab jawab bina calls kiye mil sakta hai:

- call 1 khud `walk(n)` hai;
- agli `size(n - 1)` calls `walk(n - 1)` ki calls hain;
- unke baad wali calls `walk(n - 2)` ki calls hain.

`k` `size(85) = 840392281454979345` jitna bada ho sakta hai. `k` aur sizes ke liye 64-bit integers lo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
