Ek dye workshop `n` boondon ka log rakhti hai. Boond `p` ka colour code `c_p` hai. Log ke kisi hisse ka mixture sirf is par depend karta hai ki usme **har colour ki kitni boondein** hain, unke kram par nahi.

Inspector `q` checks deta hai. Har check me same length `len` ke do hisse hain: ek boond `i` se shuru, doosra boond `j` se. Hisse overlap kar sakte hain. Har check me batao ki inme se kya sach hai:

- Dono mixtures barabar hain. `0 0` print karo.
- Unme theek ek boond ka fark hai: pehle hisse ki colour `x` wali ek boond ko colour `y` (`x ≠ y`) kar do to wo doosre ke barabar ho jaata hai. **`x y` print karo.**
- Kuch aur ho. `-1 -1` print karo.

Function `compareWindows(colours, checks)` likho (Python aur C me: `compare_windows`) jo har check ka pair lautaye.
