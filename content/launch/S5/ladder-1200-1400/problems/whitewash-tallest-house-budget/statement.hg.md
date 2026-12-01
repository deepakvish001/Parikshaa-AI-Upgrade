Diwali se pehle Rafiq bhai ki safedi wali team Lucknow ki ek lambi gali ke ghar rangti hai. `n` ghar ek line me khade hain, aur ghar `i` (1 se ginte hue) `h[i]` centimetre ooncha hai.

Team ek doosre ke bagal wale gharon ka ek **run** rangti hai, ghar `l` se ghar `r` tak. Poore run ke liye wo ek bamboo ka scaffold kiraye par lete hain, aur wo run ke **sabse oonche** ghar jitna ooncha hona chahiye. Kiraya har ghar ke hisaab se lagta hai, to

`cost(l, r) = (the tallest h[i] with l ≤ i ≤ r) × (r - l + 1)`.

Residents ki committee ne Rafiq bhai ko `B` rupees ka budget diya hai.

**Sabse lambe run ki lambai print karo jiska kharcha zyada se zyada `B` ho, aur wo ghar jahan se wo shuru hota hai.** Agar kai runs ki lambai sabse lambi ho, to wo print karo jo **sabse left** se shuru ho. Agar ek akela ghar bhi `B` se zyada ka ho, to `0 0` print karo.

Udaharan ke liye, `B = 12` aur heights `6 2 3 1 4 2 1` ke saath, run `2 3 1` (ghar 2 se 4) ka kharcha `3 × 3 = 9` hai. 4 gharon ka har run 12 se zyada ka hai, to jawab `3 2` hai.

Function `longestRun(h, B)` likho, jo lambai aur shuruaat lautata hai. Python aur C me naam `longest_run` hai. `200000` tak gharon ke saath, har shuruaat aazmana aur usse right chalna lagbhag `2 · 10^10` steps le sakta hai.
