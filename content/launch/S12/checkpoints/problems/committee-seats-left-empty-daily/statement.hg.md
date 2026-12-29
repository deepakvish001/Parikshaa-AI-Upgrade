**`q` badlaavon me se har ek ke baad batao ki committees me kam se kam kitni seats khali rahengi.**

- `n` members aur `m` committees hain.
- Member `i` **zyada se zyada** `a[i]` committees me baithta hai. Committee `j` me `b[j]` seats hain.
- Ek member ek hi committee me zyada se zyada ek seat le sakta hai. Koi bhi member kisi bhi committee me ja sakta hai.
- Jitni ho sake utni seats bhari jaati hain.
- Badlaav ek ke baad ek aate hain, aur har badlaav tika rehta hai:
  - `1 i c`: limit `a[i]` me `c` judta hai;
  - `2 j c`: seats `b[j]` me `c` judta hai.
- Yahan `c` `1` ya `-1` hai.
- Har badlaav ke baad saari seats shuru se bhari jaati hain, to kisi ko purani seat rakhni zaroori nahi.

Function `emptySeats(n, m, a, b, changes)` likho (Python aur C me: `empty_seats`) jo har badlaav ke liye ek number lautaye.
