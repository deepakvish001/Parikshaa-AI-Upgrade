Priya apne college ka algorithms club chalaati hai, aur coding fest se pehle wo har member ko **recurrences** ka ek page deti hai. Har ek ka shape hai

```text
T(n) = a · T(n / b) + n^d
```

Ye aise function ko batata hai jo `n^d` kaam khud karta hai, phir khud ko `a` baar `b` guna chhote inputs par bulaata hai. Recursion tree banao: level `i` par `a^i` calls hain, har ek size `n / b^i` par, to poora level `n^d · (a / b^d)^i` kaam karta hai. Sab kuch ek comparison par tika hai:

- agar `a < b^d`, to neeche jaate hue levels **chhote** hote hain, aur upar wali call sabse zyada kaam karti hai. `ROOT` print karo.
- agar `a = b^d`, to **har level barabar** kaam `n^d` karta hai. `EVEN` print karo.
- agar `a > b^d`, to neeche jaate hue levels **bade** hote hain, aur leaves sabse zyada kaam karti hain. `LEAVES` print karo.

Jaise, merge sort me `a = 2`, `b = 2`, `d = 1` hai: `2 = 2^1`, to `EVEN`. Recurrence `T(n) = 8 · T(n / 2) + n^2` me `8 > 2^2 = 4` hai, to `LEAVES`.

Tumhe `t` recurrences milte hain. **Har ek ke liye `ROOT`, `EVEN` ya `LEAVES` print karo.**

Ek function `compareWithPower(a, b, d)` likho (Python aur C me: `compare_with_power`) jo `-1` lautaye agar `a < b^d`, `0` agar `a = b^d` aur `1` agar `a > b^d`.

Dhyaan do: `a` aur `b` `10^18` tak bade ho sakte hain aur `d` `60` tak, to `b^d` me hazaar se zyada digits ho sakte hain. Ye kisi integer type me nahi aata, aur `double` ya logarithm itne digits nahi rakhta ki `a = b^d` ko `a = b^d - 1` se alag kar sake. Jawab exact hona chahiye.
