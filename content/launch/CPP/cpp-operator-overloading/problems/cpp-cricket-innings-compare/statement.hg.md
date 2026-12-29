`struct Innings { int runs; int balls; };` ke liye `operator<` aur `operator==` likho. Har ek do `const Innings&` leta hai aur `bool` deta hai.

- `a < b` true hai jab `a`, `b` se **kharab** ho: kam runs, ya utne hi runs **zyada** balls mein.
- `a == b` true hai jab runs aur balls dono match karein.

Program likha hua hai. Wo ab tak ki best innings rakhta hai, innings 1 se shuru, aur sirf behtar se badalta hai. Har agli innings ke liye wo print karta hai ki best ke muqable kaisi hai, aur innings 1 ke barabar hai ya nahi.
