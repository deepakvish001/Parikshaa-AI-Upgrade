Text mein type kiye har amount ko, jaise `1,250.50`, `Rs 300`, `(45)`, `12k` ya `N/A`, number mein badlo, ya use missing mark karo.

Ye steps **isi kram mein** chalao. "Trim" matlab: dono siron ke spaces hatao. Capital aur small letters har jagah ek jaise hain.

1. Trim karo. Agar kuch nahi bacha, ya text `n/a`, `na`, `nil` ya `-` hai, to wo **missing** hai.
2. Agar `(` se shuru ho aur `)` par khatam ho, to ye dono hatao aur trim karo. Aakhri number ka sign badal jaata hai.
3. Agar `rs.` se shuru ho to use hatao; nahi to agar `rs` se shuru ho to use hatao. Phir trim.
4. Agar `lakh` par khatam ho to use hatao aur number ko 100000 se guna karo; nahi to agar `k` par khatam ho to use hatao aur 1000 se guna karo. Phir trim.
5. Har comma hatao, jahan bhi ho.
6. Jo bacha wo **plain number** hona chahiye: aage zyada se zyada ek `-`, phir ek ya zyada digits, phir point ho to uske baad ek ya zyada digits. Aur kuch nahi, ek space bhi nahi. Warna text **missing** hai.

Har step zyada se zyada ek baar hota hai. Isliye `(-45)` 45 hai, aur `-Rs 45` missing hai.

**`clean_amounts(texts)` likho.** `texts` strings ki list hai. Usi lambai ka **float array return karo**, har missing ke liye `np.nan`.
