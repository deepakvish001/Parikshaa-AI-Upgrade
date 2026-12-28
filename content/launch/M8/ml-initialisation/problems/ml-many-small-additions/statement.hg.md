Kuch deep networks mein signal kabhi badla nahi jaata. Wo ek hi stream ki tarah behta hai, aur `N` blocks mein se har ek usme sirf kuch **jodta** hai:

$$x_i = x_{i-1} + a \cdot f_i(x_{i-1}), \quad i = 1, \dots, N$$

Number $a \ge 0$ sab blocks ke liye ek hi hai. Wo tay karta hai ki training ki shuruaat mein ye jod kitne tez hain. Inke baare mein hume ye pata hai:

- stream mean 0 aur variance `v0` se shuru hoti hai;
- $f_i(x_{i-1})$ ka mean 0 hai aur uska $x_{i-1}$ se koi correlation nahi hai;
- $f_i(x_{i-1})$ ka variance $x_{i-1}$ ke variance ka $g_i$ guna hai, yaani us stream ka jo block $i$ mein aati hai. Number $g_i$ block ka **gain** hai.

Ek aam rule $a = 1 / \sqrt{N}$ leta hai aur gains ko dekhta hi nahi. Hume jaanna hai ki rule kitna achha hai. Isliye multiplier ko aise likho

$$a = \frac{c}{\sqrt{N}}$$

aur $c$ dhoondho: jab $c = 1$ ho, to rule sahi hai.

**`tune_branches(v0, gains, targets)` likho.** `gains` 1-D float array hai jisme `N` values hain, aur `targets` bhi 1-D float array hai. Do cheezein return karo:

- ek array jisme har target ke liye ek $c \ge 0$ ho: is $c$ se saare `N` blocks ke baad stream ka variance theek target hota hai. Agar target `v0` ke barabar hai, to jawab `0` hai. Agar koi $c$ target tak nahi pahunchta, to jawab `-1` hai;
- aam rule, $c = 1$, ke saath aakhri variance ka base 10 wala logarithm.

Inputs ko mat badalna. Rule wala variance khud float ke liye bahut bada ho sakta hai; uska logarithm kabhi nahi.
