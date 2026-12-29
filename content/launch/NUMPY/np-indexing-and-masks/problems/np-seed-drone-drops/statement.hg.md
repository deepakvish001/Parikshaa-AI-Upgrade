**`sow_report(h, w, row, col, seeds, need)` likho** jo do arrays return kare:

1. `h × w` array jisme har square me gire beej hon,
2. do columns wala array, har **thin** square (`need` se kam beej) ke liye ek line `[r, c]`, pehle row phir column ke order me.

Khet me `h` rows aur `w` columns hain, `0` se numbered. Drone `k` drops karta hai; drop `j` row `row[j]`, column `col[j]` par `seeds[j]` beej ke saath nishana lagata hai. Bahar ka nishana **sabse paas wale square** me girta hai: `0` se neeche ki row `0`, aakhri se aage ki `h - 1`, aur columns ke saath bhi yahi.

`row`, `col` aur `seeds` `int64` arrays hain. Inhe mat badlo.
