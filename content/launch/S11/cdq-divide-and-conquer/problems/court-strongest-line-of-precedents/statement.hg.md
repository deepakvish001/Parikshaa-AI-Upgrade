Ek vakeel record room me purane judgments dhoondhti hai. Kul `n` judgments hain, date ke kram me likhe hue. Judgment `i` level `a_i` ki court ne diya tha. Uski ek **authority** `s_i`, pages me ek **lambai** `t_i`, aur ek **apni value** `w_i` hai, jo negative bhi ho sakti hai (koi atpata judgment case ko nuksaan karta hai).

Wo **precedents ki ek line** banati hai: ek ya zyada judgments, date ke kram me liye hue (beech ke chhod sakti hai), jisme ek chune judgment se agle par **court level kabhi neeche nahi jaata**.

Line ki taaqat hai:

- chune hue judgments ke `w_i` ka jod, aur
- line ke har do padosiyon ke liye **pehle wale ki authority guna baad wale ki lambai**.

**Kisi line ki sabse badi taaqat nikaalo.**

Function `strongestLine(a, s, t, w)` likho (Python aur C me: `strongest_line`) jo ye number lautaye.
