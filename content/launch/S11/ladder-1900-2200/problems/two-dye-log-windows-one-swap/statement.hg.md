Log me `n` boondein hain, aur boond `p` ka colour code `c_p` hai. `q` checks me se har ek same length `len` ke do hisse batata hai, ek boond `i` se shuru, doosra boond `j` se. Hisse ka mixture ye hai ki usme **har colour ki kitni boondein** hain, unka kram nahi. **Har check ke liye inme se ek print karo:**

- Dono mixtures barabar hain: `0 0` print karo.
- Unme theek ek boond ka fark hai: pehle hisse ki colour `x` wali ek boond ko colour `y` (`x ≠ y`) kar do to wo doosre ke barabar ho jaata hai. **`x y` print karo.**
- Kuch aur ho: `-1 -1` print karo.

Hisse overlap kar sakte hain.

Function `compareWindows(colours, checks)` likho (Python aur C me: `compare_windows`) jo har check ka pair lautaye.
