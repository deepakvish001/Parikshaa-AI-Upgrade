Madurai ki ek hardware dukaan mein chaar log ek hi column mein amount type karte hain, sab apne apne tareeke se: `1,250.50`, `Rs 300`, `(45)`, `12k`, `N/A`. Jodne se pehle har text ko number banana hai, ya missing maanna hai.

Har text ko in steps se padho, **isi kram mein**. "Trim" ka matlab: dono siron ke spaces hatao. Bade aur chhote letters har jagah ek jaise hain.

1. Trim karo. Kuch na bache, ya text `n/a`, `na`, `nil` ya `-` ho, to wo **missing** hai.
2. Agar wo `(` se shuru aur `)` par khatam hota hai, to in dono ko hatao aur trim karo. Aakhri number ka sign palat jaata hai.
3. Agar wo `rs.` se shuru hota hai, to use hatao; nahi, par `rs` se shuru hota hai, to use hatao. Phir trim karo.
4. Agar wo `lakh` par khatam hota hai, to use hatao aur number ko 100000 se multiply karo; nahi, par `k` par khatam hota hai, to use hatao aur 1000 se multiply karo. Phir trim karo.
5. Har comma hatao, jahan bhi ho.
6. Jo bache wo **seedha number** hona chahiye: aage zyada se zyada ek `-`, phir ek ya zyada digits, phir, agar point hai, to uske baad ek ya zyada digits. Aur kuch nahi ho sakta, space bhi nahi. Seedha number na ho to text **missing** hai.

Har step zyada se zyada ek baar hota hai. Isliye `(-45)` ka matlab 45 hai, aur `-Rs 45` missing hai.

**`clean_amounts(texts)` likho.** `texts` strings ki list hai. Utni hi lambi float array return karo, har missing ke liye `np.nan`.
