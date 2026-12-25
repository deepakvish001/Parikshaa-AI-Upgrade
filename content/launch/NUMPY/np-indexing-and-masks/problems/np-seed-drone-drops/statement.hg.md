Ek khet `h` rows aur `w` columns ke squares mein banta hai, `0` se numbered. Ek drone `k` drops karta hai. Drop `j` row `row[j]` aur column `col[j]` par nishana lagata hai aur `seeds[j]` beej le jaata hai.

Hawa se nishana khet ke bahar ja sakta hai. Bahar fence hai, isliye aise beej **sabse paas wale square** mein girte hain: `0` se neeche ki row `0` ban jaati hai, aakhri row se aage ki `h - 1`, aur columns ke saath bhi yahi.

Jis square mein `need` se kam beej aaye wo **thin** hai.

**`sow_report(h, w, row, col, seeds, need)` likho** jo do arrays return kare:

1. `h × w` array jisme har square mein gire beej hon,
2. do columns wala array, har thin square ke liye ek line `[r, c]`, pehle row phir column ke order mein.

`row`, `col` aur `seeds` `int64` arrays hain. Inhe badlo mat.
