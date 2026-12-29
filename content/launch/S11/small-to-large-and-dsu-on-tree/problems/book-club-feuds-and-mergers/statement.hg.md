`n` readers hain, shuru me har ek apne alag club me. Phir `q` events `t a b` ek ke baad ek hote hain. **Har event ke liye batao ki wo accept hua ya nahi.**

- `t = 1`: `a` ke club aur `b` ke club ke beech **jhagda** (feud) shuru hota hai. `a` aur `b` ek hi club me hon to reject, warna accept.
- `t = 2`: `a` aur `b` ke clubs **merge** hona chahte hain. Pehle se ek club hain to jawab haan. Dono clubs ke beech feud hai to jawab na. Warna wo ek club ban jaate hain.

Reject hue event se kuch nahi badalta. Feud clubs ke beech hota hai, sirf do readers ke beech nahi, aur kabhi khatam nahi hota. Merge hue club ke paas dono purane clubs ke saare feuds hote hain.

Function `answerEvents(n, t, a, b)` likho (Python aur C me: `answer_events`) jo `q` characters ki string de: accept hue event ke liye `Y` aur reject hue ke liye `N`.
