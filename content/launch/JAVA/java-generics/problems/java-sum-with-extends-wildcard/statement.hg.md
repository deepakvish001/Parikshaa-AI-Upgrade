Amounts ke registers par do methods likho; unme `Integer`, `Long`, dono mix, ya `Dozen extends Number` class ho sakti hai. **Har entry zyada se zyada `cap` ginti hai** (badi entry `cap`). Negative amount wapsi hai.

- `static long total(List<? extends Number> register, long cap)`: limit ke baad saari entries ka sum; khaali register par `0`.
- `static int biggest(List<? extends List<? extends Number>> registers, long cap)`: sabse bade total wale register ka number (`1` se); tie mein sabse chhota number.

`Dozen` ka `longValue()` dozens ka barah guna hai. Program har register ke liye `total`, phir ek baar `biggest` call karta hai.
