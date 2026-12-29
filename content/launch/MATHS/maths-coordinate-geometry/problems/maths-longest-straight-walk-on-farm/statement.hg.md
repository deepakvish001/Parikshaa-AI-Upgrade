Ek raasta flat map par point se point jaata hai; har **step** ek point `(x, y)` se agle tak seedhi line hai. **Sabse lambe straight stretch ke steps ki ginti aur uska smallest step batao.**

- **Straight stretch** matlab lagataar steps jo sab **ek hi taraf** jaate hain. Usi line par ulta mudna alag taraf hai.
- Do numbers ka **gcd** wo sabse bada whole number hai jo dono ko divide karta hai.
- Move `(dx, dy)` ka **smallest step** `(dx/g, dy/g)` hai, jahan `g`, `|dx|` aur `|dy|` ka gcd hai.
- Kai stretches sabse lambe hon to jo pehle chala gaya wo lo.

Function `longestStraight(x, y)` likho (Python aur C me: `longest_straight`).
