Har square se ek move aage dekhkar check karo ki state values ki table sach mein us fixed plan (policy) ki hai ya nahi.

**`check_table(P, R, plan, V, gamma, tol)` likho.** `P` ka shape `(S, A, S)`, `R` ka `(S, A)`, `plan` mein har square ka ek move, `V` mein har square ka ek float. $R_{s,a}$ square $s$ par move $a$ ke points hai, $P_{s,a,s'}$ square $s'$ par pahunchne ka chance, $\gamma$ discount. $\pi(s)$ plan wala move ho to:

$$L_s = R_{s,\pi(s)} + \gamma \sum_{s'} P_{s,\pi(s),s'}\, V_{s'}$$

Sahi table mein har jagah $L_s = V_s$ hota hai. Square ka **gap** $|L_s - V_s|$ hai. Sabse bada gap $g$ ho to:

$$\text{bound} = \frac{g}{1 - \gamma}$$

**Chaar cheezein return karo:** sabse bade gap wala square, wo gap, bound, aur `True` agar sabse bada **gap** `tol` se zyada na ho, warna `False`. Squares aur moves 0 se numbered hain. `0.000000001` se kam farak wale gaps barabar hain; tab sabse chhota square number return karo.
