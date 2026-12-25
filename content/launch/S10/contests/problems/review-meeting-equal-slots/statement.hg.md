Ek queue me `n` pull requests hain, aur pull request `i` ko `a_i` minute ka review chahiye. Review meeting queue se pull requests **kram me, bina chhode** leti hai, kisi position `s` se shuru karke.

Meeting tool meeting ke har pull request ko **ek barabar slot** deta hai: unme se sabse slow wale ke minute. Yaani `c` pull requests ki meeting `c × max` minute chalti hai, jahan `max` usme sabse bada `a` hai.

`q` sawaalon `(s, x)` me se har ek ke liye **batao ki position `s` se shuru hone wali meeting zyada se zyada kitne pull requests le sakti hai, agar wo zyada se zyada `x` minute chal sakti hai**. Positions 1 se shuru hoti hain.

Function `meetingLengths(a, s, x)` likho (Python aur C me: `meeting_lengths`) jo har sawaal ke liye ek number lautaye.
