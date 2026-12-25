Ek library me `n` readers hain. Shuru me har reader apne alag book club me hai. Phir `q` events ek ke baad ek hote hain. Har event `t a b` hai, jahan `a` aur `b` readers hain.

- `t = 1`: `a` ke club aur `b` ke club ke beech **jhagda** (feud) shuru hota hai. Agar `a` aur `b` ek hi club me hain, to library ye event reject karti hai aur kuch nahi badalta. Warna ye accept hota hai.
- `t = 2`: `a` aur `b` ke clubs **merge** hona chahte hain. Agar wo pehle se ek hi club hain, to jawab haan hai. Agar dono clubs ke beech feud hai, to jawab na hai aur kuch nahi badalta. Warna wo ek club ban jaate hain.

Feud clubs ke beech hota hai, sirf naam liye gaye do readers ke beech nahi. Wo kabhi khatam nahi hota. Clubs merge hone par naye club ke paas dono purane clubs ke saare feuds hote hain.

**Har event ke liye batao ki wo accept hua ya nahi.**

Function `answerEvents(n, t, a, b)` likho (Python aur C me: `answer_events`) jo `q` characters ki string de: accept hue event ke liye `Y` aur reject hue ke liye `N`.
