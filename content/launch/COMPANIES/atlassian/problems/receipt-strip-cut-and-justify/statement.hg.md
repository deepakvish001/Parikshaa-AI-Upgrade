Dukaan ka printer note ek strip par chhapta hai jo theek `w` characters chaudi hai. Wo space ki jagah dot `.` chhapta hai. Wo words ko kram se leta hai aur ek ek line bharta hai.

Agle word (ya uske bache hisse) ke liye:
1. Agar wo abhi wali line me aa jata hai, to use wahan rakho. Line me pehle se kuch ho to us se pehle ek dot chahiye.
2. Agar nahi aata, to us ek dot ke baad bachi khali jagah `f` gino (khali line par `f = w`). Agar `f ≥ 3` hai, to uske pehle `f - 1` letters aur ek hyphen `-` wahan rakho. Ab line bhar gayi, aur word ka bacha hissa naye word ki tarah aage jata hai.
3. Warna line khatam karo aur khali line par dobara try karo.

Phir har poori line ko width `w` tak pad kiya jata hai. **Aakhri line chhodkar har line me**, agar do ya zyada pieces hain to extra dots gaps me jaate hain: saare gaps me zyada se zyada ek dot ka fark, aur extra dot **left** wale gaps ko milta hai. Ek piece wali line, aur aakhri line, pieces ke beech ek hi dot rakhti hai aur dots aakhir me lagte hain.

**Strip ki lines print karo.** Function `printStrip(w, words)` likho (Python me: `print_strip`; C me wo lines print karta hai).
