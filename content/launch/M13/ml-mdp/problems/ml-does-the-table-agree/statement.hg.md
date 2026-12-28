Class 8 ne ek board game banaya hai. Har square par player `A` moves mein se ek chunta hai, kuch points jeetta hai, aur ek spinner agla square tay karta hai. Meera hamesha ek hi **plan** khelti hai: square $s$ par wo move $\pi(s)$ chunti hai. Usne ek table `V` likhi hai jo batati hai ki uske plan par chalne se har square kitne points ka hai.

Aisi table ko bina khele bhi jaancha ja sakta hai. Har square se ek move aage dekho:

$$L_s = R_{s,\pi(s)} + \gamma \sum_{s'} P_{s,\pi(s),s'}\, V_{s'}$$

Yahan $R_{s,a}$ square $s$ par move $a$ ke points hain, $P_{s,a,s'}$ square $s'$ par pahunchne ka chance, aur $\gamma$ baad ke points ka discount. Sachchi table mein har square par $L_s$ aur $V_s$ barabar hote hain. Square ka **gap** $|L_s - V_s|$ hai, aur sabse bada gap $g$ ye bhi batata hai ki table sach se kitni door ho sakti hai: koi entry isse zyada galat nahi hai

$$\text{bound} = \frac{g}{1 - \gamma}$$

**`check_table(P, R, plan, V, gamma, tol)` likho.** `P` ki shape `(S, A, S)` hai, `R` ki `(S, A)`, `plan` mein har square ka ek move hai aur `V` mein ek float. Chaar cheezein return karo: sabse bade gap wala square, wo gap, bound, aur `True` agar sabse bada **gap** `tol` ya usse kam hai, warna `False`. Squares aur moves 0 se numbered hain. Jin gaps mein `0.000000001` se kam ka farq ho wo barabar maane jaate hain; tab sabse chhota square number return karo.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
