`A` ki kamzor layers hata kar har gaane ke liye least squares solve karo.

`A[i][j]` batata hai ki fader $j$ 1 badhe to microphone $i$ kitna sunta hai. Kamzor fader mixes chhoti si noise par faders ko bahut upar (5000 tak) bhej dete hain, isliye unhe chhod dete hain. Likho

$$A = \sum_l s_l \, u_l v_l^\top, \qquad s_1 \ge s_2 \ge \dots > 0$$

jahan $u_l$ lambai 1 ke aur aapas me right angle par hain, aur $v_l$ bhi. $s_l$ layer $l$ ki strength hai.

Har gaane ka apna `cuts[j]` hai. Gaane $j$ ke liye:

1. sirf $s_l > \text{cuts}_j \cdot s_1$ wali layers rakho; unka jod $A_j$ hai;
2. wo saare $x$ lo jo $\|A_j x - b_j\|$ sabse chhota karein, jahan $b_j$ `B` ka column $j$ hai;
3. unme sabse chhoti $\|x\|$ wala lo.

**`set_faders(A, B, cuts)` likho.** `A` `(m, n)` float array hai, `B` `(m, songs)` aur `cuts` me `songs` numbers.

**Do arrays return karo: faders `X`, shape `(n, songs)`, har gaane ka ek column, aur har gaane me rakhi layers ki ginti.** Zeros wali table me koi layer nahi; tab saare faders 0. Har ready `np.linalg` call allowed hai.
