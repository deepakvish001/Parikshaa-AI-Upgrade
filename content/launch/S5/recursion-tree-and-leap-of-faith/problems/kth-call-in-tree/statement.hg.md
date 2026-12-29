Ye function lo:

```text
walk(n):
    if n >= 2:
        walk(n - 1)
        walk(n - 2)
```

`walk(0)` aur `walk(1)` koi call nahi karte. `n ≥ 2` par `walk(n - 2)` tabhi shuru hota hai jab poora `walk(n - 1)` khatam ho jaaye. `walk(4)` ki calls ko **shuru hone ke order me** number do:

```text
call:      1  2  3  4  5  6  7  8  9
argument:  4  3  2  1  0  1  2  1  0
```

Yaani call 2 `walk(3)` hai aur call 7 doosra `walk(2)`.

**`t` pairs `n`, `k` me se har ek ke liye `walk(n)` ki call number `k` ka argument print karo.** `walk(85)` me `8 · 10^17` se zyada calls hain, isliye use bana nahi sakte.

`kthCall(n, k)` function likho (Python aur C me: `kth_call`). `size(m)` maano `walk(m)` ki calls ki ginti, khud samet: `size(0) = size(1) = 1` aur `size(m) = 1 + size(m - 1) + size(m - 2)`. Pehle ye nikaalo. Phir:

- call 1 `walk(n)` khud hai;
- agli `size(n - 1)` calls `walk(n - 1)` ki hain;
- uske baad wali `walk(n - 2)` ki.

`k` `size(85) = 840392281454979345` tak bada ho sakta hai: `k` aur sizes ke liye 64-bit integers use karo (C++ aur C me `long long`, Java me `long`, JavaScript me `BigInt`).
