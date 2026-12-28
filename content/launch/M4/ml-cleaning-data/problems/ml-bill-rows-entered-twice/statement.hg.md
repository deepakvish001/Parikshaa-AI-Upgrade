Kanpur ki ek kirana dukaan mein har raat do helper din ke kaagaz wale bill ek table mein type karte hain. Kuch bill do baar type ho jaate hain, aur phir bikri asli se zyada dikhti hai.

Table ek **2-D array** hai: har row ek bill entry hai, har column uski ek baat (bill number, item code, pieces wagairah). `rows[i]` row `i` hai, aur `rows[[0, 2]]` row 0 aur 2 ko isi kram mein chunta hai. Poori rows chunne ka ye tareeka yahan nayi cheez hai.

Do rows tabhi **same** hain jab wo **har** column mein barabar hon.

**`keep_first(rows)` likho.** `rows` ek 2-D `int64` array hai jisme `n` rows aur `c` columns hain. Unhi columns wala 2-D array return karo jisme har alag row ek hi baar aaye: uski copies mein se pehli rehti hai, baad ki saari hat jaati hain. Bachi hui rows apne purane kram mein rehti hain. `rows` ko mat badalna.
