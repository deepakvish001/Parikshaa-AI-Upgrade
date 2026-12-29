Har recurrence `T(n) = a · T(n / b) + n^d` ke liye batao uske recursion tree ka kaunsa hissa sabse zyada kaam karta hai.

```text
T(n) = a · T(n / b) + n^d
```

Tree ke level `i` par `a^i` calls hain, har ek size `n / b^i` par, to level `n^d · (a / b^d)^i` kaam karta hai. Isliye:

- `a < b^d` ho to neeche jaate levels **chhote** hote hain aur upar wali call sabse zyada karti hai. `ROOT` print karo.
- `a = b^d` ho to **har level barabar** kaam `n^d` karta hai. `EVEN` print karo.
- `a > b^d` ho to levels **bade** hote hain aur leaves sabse zyada karti hain. `LEAVES` print karo.

Jaise merge sort me `a = 2`, `b = 2`, `d = 1`: `2 = 2^1`, to `EVEN`. `T(n) = 8 · T(n / 2) + n^2` me `8 > 2^2 = 4`, to `LEAVES`.

`t` recurrences milte hain. **Har ek ke liye `ROOT`, `EVEN` ya `LEAVES` print karo.**

Function `compareWithPower(a, b, d)` likho (Python aur C me: `compare_with_power`) jo `a < b^d` par `-1`, `a = b^d` par `0` aur `a > b^d` par `1` lautaye.

`a` aur `b` `10^18` tak aur `d` `60` tak ho sakta hai, to `b^d` me hazaar se zyada digits ho sakte hain. Wo kisi integer type me nahi aata, aur `double` ya logarithm `a = b^d` aur `a = b^d - 1` me fark nahi kar sakta. Jawab exact hona chahiye.
