Diye order se rows mix karo aur **aakhri** wali rows ko test pile banao.

Mili list ki jagah `i` par office list ki row number `order[i]` hai. Rows 0 se gini jaati hain.

Test pile ka size `percent` se aata hai:

1. `n` rows ka `percent` percent lo, sabse paas ke poore number tak round. Theek aadha **upar** jaata hai, to 2.5, 3 banta hai.
2. 0 aaye to 1 lo. `n` aaye to `n - 1`. Dono piles mein kam se kam ek row.

**`split_rows(rows, order, percent)` likho.** `rows` 2-D array hai, har line ek meter row. Mili list ki **aakhri** rows test pile hain aur unse pehle ki saari train pile. **Do 2-D arrays `train, test` return karo**, dono mili list ke kram mein. Inputs mat badalna.
