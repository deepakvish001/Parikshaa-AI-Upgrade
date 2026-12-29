**Top-left square se bottom-right square tak zyada se zyada `s` steps wali walk ka sabse bada gap batao.** Agar aisi koi walk wahan pahunchti hi nahi, to jawab `-1` hai.

- Kila `r` rows aur `c` columns ka hai. `.` khula square, `#` deewar, `G` khula square jahan guard post hai.
- Upar, neeche, left ya right chalte ho, deewar me kabhi nahi.
- Square ka **gap** sabse paas wale guard post tak `|row difference| + |column difference|` hai. Deewarein ise nahi rokti.
- Walk ka gap uske saare squares me **sabse chhota** gap hai, dono siron samet.

`bestGap(fort, s)` likho (Python aur C me: `best_gap`) jo ye number lautaye.
