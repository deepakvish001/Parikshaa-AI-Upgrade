Har start ke liye batao ki `x` minute tak ki meeting me kitne pull requests aa sakte hain.

- Queue me `n` pull requests hain; pull request `i` ko `a_i` minute chahiye.
- Meeting unhe **kram me, bina chhode**, position `s` se leti hai.
- Meeting ke har pull request ko **ek barabar slot** milta hai: sabse slow wale ke minute. `c` pull requests wali meeting `c × max` minute chalti hai, jahan `max` uska sabse bada `a` hai.

`q` sawaal `(s, x)` me har ek ke liye **position `s` se shuru meeting zyada se zyada `x` minute ki ho to usme zyada se zyada kitne pull requests aa sakte hain, batao**. Positions 1 se shuru hoti hain.

Function `meetingLengths(a, s, x)` likho (Python aur C me: `meeting_lengths`) jo har sawaal ka ek number lautaye.
