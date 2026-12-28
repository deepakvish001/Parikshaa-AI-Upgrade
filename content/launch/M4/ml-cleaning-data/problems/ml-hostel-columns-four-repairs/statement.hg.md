Kota ke ek hostel ke warden ke paas students ki table hai: har student ki ek row, har baat ka ek column. Kai khaane khaali hain aur unmein `nan` hai. Ek hi marammat har column ke liye theek nahi, isliye warden har column ke upar ek shabd likhta hai:

- `drop`: ye baat zaroori hai, isliye jis student ki ye nahi hai use table se hata do,
- `mean`: gaps mein column ka average bharo,
- `median`: gaps mein column ki beech wali value bharo,
- `flag`: gaps mein `0` bharo, aur ek naya column jodo jisme gap ki jagah `1` ho aur baaki jagah `0`.

Kram zaroori hai:

1. Pehle **har** wo row hatao jisme kisi bhi `drop` column mein gap ho.
2. Phir average aur beech wali value nikalo, sirf **bachi** hui rows se aur sirf wahan maujood values se.
3. Naye flag columns saare purane columns ke baad aate hain, apne `flag` columns ke kram mein.

Median ke liye maujood values ko sort karo. Ginti odd ho to beech wali lo; even ho to beech ki do values ka average lo. Agar kisi `mean` ya `median` column mein koi maujood value na bachi ho, to uske gaps mein `0` bharo.

**`repair_table(table, policy)` likho.** `table` ek 2-D float array hai jisme `n` rows aur `c` columns hain, `policy` `c` shabdon ki list hai. 2-D array return karo jisme bachi hui rows apne purane kram mein hon, aur columns ki ginti `c` plus `flag` columns ki ginti ho. Agar koi row na bache, to usme 0 rows hongi par saare columns phir bhi honge. `table` ko mat badalna.
