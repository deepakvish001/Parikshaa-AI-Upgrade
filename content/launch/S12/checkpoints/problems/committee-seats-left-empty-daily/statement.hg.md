Nayi parliament me `n` members aur `m` committees hain. Member `i` **zyada se zyada** `a[i]` committees me baithne ko taiyaar hai. Committee `j` me `b[j]` seats hain. Ek member ek hi committee me zyada se zyada ek seat le sakta hai. Koi bhi member kisi bhi committee me ja sakta hai.

Speaker jitni ho sake utni seats bharta hai. Phir hafte bhar me `q` badlaav ek ke baad ek aate hain, aur har badlaav tika rehta hai:

- `1 i c`: limit `a[i]` me `c` judta hai;
- `2 j c`: seats `b[j]` me `c` judta hai.

Yahan `c` `1` ya `-1` hai. Har badlaav ke baad saari seats shuru se bhari jaati hain, to kisi ko purani seat rakhni zaroori nahi.

**Har badlaav ke baad batao ki kam se kam kitni seats khali rahengi.**

Function `emptySeats(n, m, a, b, changes)` likho (Python aur C me: `empty_seats`) jo har badlaav ke liye ek number lautaye.
