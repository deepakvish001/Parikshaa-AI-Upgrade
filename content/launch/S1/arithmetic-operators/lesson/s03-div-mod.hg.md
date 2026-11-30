**Integer division kaatta hai, round nahi karta.** `9 / 4` `2` hai, `2.25` nahi aur `3` bhi nahi. `199 / 100` `1` hai. Point ke baad ka hissa phenk diya jaata hai.

`%` ke chaar use jo baar-baar milenge:

| Sawaal | Code | 4729 ke liye |
|---|---|---|
| aakhri digit | `n % 10` | 9 |
| aakhri digit ke alaawa sab | `n / 10` | 472 |
| kya even hai? | `n % 2` 0 hai | 4729 % 2 = 1, isliye odd |
| kya `n`, `k` ka multiple hai? | `n % k` 0 hai | 4729 % 7 = 4, isliye nahi |

**Negative numbers.** C++ aur Java dono me `/` zero ki taraf kaatta hai aur `%` baayein number ka sign rakhta hai: `-7 / 2` `-3` hai aur `-7 % 3` `-1` hai. (Java me `Math.floorMod(-7, 3)` bhi hai, jo `2` deta hai.) S1 me zyaadatar values positive hain, par jab sawaal negative allow kare tab ye yaad rakhna.

**Zero se kabhi bhaag ya `%` mat karo**: ye S0 wala runtime error hai.
