Ek signal kai layers se guzarta hai. Agar har layer kuch directions ko kheenche aur kuch ko dabaye, to signal jaldi kharab ho jaata hai. Isliye hume aise starting weights chahiye jinki directions aapas mein right angle par hon aur sabki length barabar ho.

Tumhe random numbers ka ek raw matrix `A` milta hai, `m` rows aur `n` columns ka. Uski **chhoti side** vectors ki list $a_1, a_2, \dots, a_k$ deti hai, jahan $k = \min(m, n)$: jab $m \ge n$ ho to `A` ke **columns**, jab $m < n$ ho to `A` ki **rows**. Inse ek nayi list $q_1, \dots, q_k$ banti hai, jise teen rules tay karte hain:

- har $q_i$ ki length 1 hai, aur koi bhi do aapas mein right angle par hain;
- $q_i$ sirf $a_1, \dots, a_i$ ka mix (weighted sum) hai, isliye $q_1$, $a_1$ ki line par hai;
- dot product $q_i \cdot a_i$ **positive** hai.

Teeno rules maanne wali list ek hi hoti hai. Weight matrix $W$ ka shape `A` jaisa hai. Uske columns (jab $m \ge n$) ya uski rows (jab $m < n$) isi kram mein $g\,q_1, \dots, g\,q_k$ hain, jahan $g$ `gain` hai.

Phir matrix ko `n` numbers wale ek vector $x$ par parkho:

$$\text{stretch} = \frac{\|W x\|}{\|x\|}$$

Yahan $\|x\|$ squares ke sum ka root hai. Jab $x$ poora zero ho, to stretch `0` hai.

**`turn_only(A, gain, x)` likho.** `A` float array hai, shape `(m, n)`, aur `x` ka shape `(n,)` hai. `W` aur stretch return karo. Inputs ko mat badalna.
