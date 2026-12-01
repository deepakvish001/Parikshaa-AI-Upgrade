Jaipur ke ek school me Mr. Rathore subah ki assembly ke liye apni class ko height ke hisaab se khada karte hain, sabse chhote student se sabse lambe tak. Wo heights, centimetres me, apne register me usi kram me rakhte hain. Kuch students ki height same hai.

Aaj ek naya student aata hai. Mr. Rathore naye student se lambe har student ko line ke lambe wale sire se shuru karke ek kadam peeche hone ko kehte hain, aur naya student khaali jagah bhar deta hai. Naye student ki **same height** wale students nahi hilte: naya student un sab ke **baad** khada hota hai.

**Nayi height `x` ko sorted line me daalo, wo position print karo jahan use rakha, aur nayi line print karo.**

Function `insertInSorted(a, size, x)` likho. Array `a` me `size` heights non-decreasing kram me hain, aur aakhir me ek khaali box, `a[size]`. `a` ko **in place** badlo: aakhri height se shuru karo aur jab tak wo `x` se badi hai, use ek box right copy karo aur ek kadam left jao. Phir `x` ko khaali jagah me likho aur uska box index (0 se gin kar) return karo. Baaki program wo index plus 1 line 1 par print karta hai, aur `a` ke saare `size + 1` boxes line 2 par, single spaces ke saath.

Agar `x` har height se chhoti hai, to wo pehle jaati hai. Agar `x` har height se badi hai, to wo aakhir me, khaali box me, jaati hai.
