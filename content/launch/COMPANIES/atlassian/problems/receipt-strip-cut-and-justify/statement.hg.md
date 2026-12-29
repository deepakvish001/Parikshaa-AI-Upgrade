Theek `w` characters chaudi strip par note chhapo, words todte aur lines justify karte hue. Space ki jagah dot `.` chhapta hai. Words kram se lo aur ek ek line bharo.

Agle word (ya uske bache hisse) ke liye:
1. Abhi wali line me aata hai to wahan rakho. Line me pehle se kuch ho to us se pehle ek dot.
2. Nahi aata to us ek dot ke baad bachi jagah `f` gino (khaali line par `f = w`). `f ≥ 3` ho to uske pehle `f - 1` letters aur ek hyphen `-` wahan rakho. Line bhar gayi, aur bacha hissa naye word ki tarah aage jaata hai.
3. Warna line khatam karo aur khaali line par dobara try karo.

Phir har poori line ko width `w` tak pad karo. **Aakhri line chhodkar har line me**, do ya zyada pieces hon to extra dots gaps me jaate hain: gaps me zyada se zyada ek dot ka fark, aur extra **left** wale gaps ko. Ek piece wali line, aur aakhri line, pieces ke beech ek hi dot rakhti hai aur dots aakhir me lagte hain.

**Strip ki lines print karo.** Function `printStrip(w, words)` likho (Python me: `print_strip`; C me wo lines print karta hai).
