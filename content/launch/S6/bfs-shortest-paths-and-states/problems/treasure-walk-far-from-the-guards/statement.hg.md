Ek kila `r` rows aur `c` columns ka grid hai. `.` khula square hai, `#` deewar hai aur `G` ek khula square hai jahan guard post hai. Tum khazana lekar top-left square se bottom-right square tak jaate ho, upar, neeche, left ya right chalte hue, deewar me kabhi nahi.

Guards deewar ke paar bhi sun lete hain. Kisi square ka **gap** sabse paas wale guard post tak `|row difference| + |column difference|` hai. Kisi walk ka gap uske saare squares me **sabse chhota** gap hai, dono siron samet.

Mashaal sirf `s` steps chalti hai. **Zyada se zyada `s` steps wali walk ka sabse bada gap batao.** Agar `s` steps me bottom-right square tak koi walk pahunchti hi nahi, to jawab `-1` hai.

Function `bestGap(fort, s)` likho (Python aur C me: `best_gap`) jo ye number lautaye.
