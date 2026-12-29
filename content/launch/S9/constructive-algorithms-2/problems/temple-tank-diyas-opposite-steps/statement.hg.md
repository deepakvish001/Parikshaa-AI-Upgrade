**Target pattern banane ke liye sabse kam moves batao, aur utni moves ka ek plan do, ya batao ki ye nahi ho sakta.** Koi bhi sahi plan chalega.

- `n` spots clockwise `0` se `n - 1` tak hain; `n - 1` ke baad `0`. Spots par `m` diye hain, ek spot par kai ho sakte hain.
- Ek **move** do alag diye leti hai: ek **ek spot clockwise** aur doosra **ek spot anticlockwise** jaata hai.
- Aakhir me `b` me likhe spots par diye hone chahiye: kai baar likhe spot ko utne diye milte hain. Kaunsa diya kahan pahunche, farak nahi padta.
- Plan zyada se zyada `m` lines `(i, j, s)` hai: move `s` baar karo jisme diya `i` clockwise aur diya `j` anticlockwise jaaye.

Function `diyaMoves(n, a, b)` likho (Python aur C me: `diya_moves`). Diya `i` (1 se ginte hue) `a` ke `i`-ve number se shuru hota hai.
