Gaps wali student table ko theek karo, har column ke liye ek rule word ke hisaab se.

**`repair_table(table, policy)` likho.** `table` 2-D float array hai jisme `n` rows aur `c` columns hain; gap matlab `nan`. `policy` `c` words ki list hai:

- `drop`: is column mein gap wala student table se nikaal diya jaata hai,
- `mean`: gaps ko column ke average se bharo,
- `median`: gaps ko column ki beech wali value se bharo,
- `flag`: gaps ko `0` se bharo, aur ek naya column jodo jisme jahan gap tha wahan `1` ho, baaki jagah `0`.

Kram zaroori hai:

1. Pehle **har** wo row nikaalo jisme kisi `drop` column mein gap hai.
2. Phir average aur median nikaalo, sirf **bachi** rows se aur sirf wahan maujood values se.
3. Naye flag columns saare purane columns ke baad aate hain, apne `flag` columns ke kram mein.

Median ke liye maujood values sort karo. Ginti odd ho to beech wali lo; even ho to beech ki do ka average. Agar kisi `mean` ya `median` column mein koi value nahi bachi, to uske gaps `0` se bharo.

**Ek 2-D array return karo**: bachi rows apne purane kram mein, aur columns `c` plus `flag` columns ki ginti. Koi row na bache to 0 rows, par saare columns. `table` ko mat badalna.
