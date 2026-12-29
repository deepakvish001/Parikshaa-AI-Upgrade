**`LoginGuard` class ko dobara likho, taaki wo kisi bhi limit aur kisi bhi waiting time par chale.** Starter mein chalta hua code hai. Usme chhah flags hain, aur wo sirf 3 galat koshish ke baad, 30 second ke liye lock kar sakta hai.

Ek guard ek account dekhta hai.

- `LoginGuard(limit, wait)`: lagataar `limit` galat koshish ke baad `wait` second ke liye lock karo.
- `tryLogin(right, now)`: koi second `now` par login karta hai; password sahi ho to `right` true hai. Ye ek word return karta hai:
  - `locked` jab account us waqt lock ho. Password dekha nahi jaata, koshish gini nahi jaati, aur lock lamba nahi hota.
  - `in` jab password sahi ho. Usse pehle ki galat koshishein bhula di jaati hain.
  - `wrong` jab password galat ho. Agar ye lagataar galat koshish number `limit` hai, to account ab se lock hai. Ye koshish khud phir bhi `wrong` return karti hai.
- `secondsLeft(now)`: **naya**. Batata hai lock abhi kitne second aur chalega, lock na ho to `0`.

Second `t` par laga lock `t + wait` se pehle ke har second ko dhakta hai. Second `t + wait` par account phir khula hai, aur galat koshish ki ginti 0 se shuru hoti hai.

Program ek saath kai guard rakhta hai, har ek ki apni limit. Uski ghadi kabhi peeche nahi jaati.

Python mein methods ke naam `try_login` aur `seconds_left` hain.
