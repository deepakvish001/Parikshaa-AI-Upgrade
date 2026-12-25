Ek airport terminal me `n` halls hain jo `n - 1` corridors se jude hain, to kisi bhi do halls ke beech theek ek hi raasta hai. Corridor `j` paar karne me `w_j` second lagte hain. Abhi hall `i` me `p_i` passengers wait kar rahe hain.

Airport **ek hall me ek passport desk** kholega, aur har passenger chalkar wahan jayega. Hall `i` me desk lagane ka kharcha `c_i` points hai. Airport **apni pasand ke ek corridor** par ek flat escalator (travelator) bhi lagayega. Wo itna tez hai ki us corridor ko paar karne me `0` second lagte hain.

Kisi plan ka **total** hai desk wale hall ka kharcha plus saare passengers ke chalne ke second ka jod.

**Sabse chhota total batao, aur desk ka wo hall jisse ye milta hai.** Agar kai halls se sabse chhota total milta hai, to sabse chhote number wala hall lo.

Function `bestDesk(n, p, c, edges)` likho (Python aur C me: `best_desk`) jo total aur hall lautaye. Ek hi hall ho to koi corridor nahi, aur total sirf `c_1` hai.
