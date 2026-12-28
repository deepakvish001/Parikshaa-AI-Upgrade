Kota ka bijli office gharon ko unke mahine ke units ke hisaab se groups mein rakhna chahta hai, kam bijli wale se zyada bijli wale tak, aur har group mein lagbhag barabar ghar hon. Borders pichhle saal ke gharon se aate hain aur phir naye gharon ke liye use hote hain.

**`use_in_bins(old, new, q)` likho.** `old` aur `new` units ke whole numbers ke 1-D float arrays hain, sorted nahi, aur `q` utne groups hain jitne office maangta hai.

**Borders.** `old` ko badhte kram mein sort karo aur jagah 0 se gino, to $n$ values mein $s_0$ sabse chhoti aur $s_{n-1}$ sabse badi hai. Border $i$, jahan $i = 0, 1, \dots, q$, jagah $p_i$ par baithta hai. Agar $k$, $p_i$ ka whole part hai, to border $b_i$ hai

$$p_i = \frac{i \cdot (n - 1)}{q}, \qquad b_i = s_k + (p_i - k) \cdot (s_{k+1} - s_k)$$

aur $b_i = s_k$ jab $p_i$ whole number ho. Har border ko 6 decimals tak round karo, taaki machine ki chhoti galti kisi ghar ko na khiska sake. Agar kuch borders barabar hon, to unmein se **sirf ek** rakho. Isliye groups `q` se kam ho sakte hain.

**Groups.** Unki ginti `0` se hai, aur group $j$ bache hue borders mein border $j$ aur border $j + 1$ ke beech hai. Jo ghar theek do groups ke beech ke border par hai, wo **upar wale** group ka hai. Pehle border par ya usse neeche wala ghar pehle group mein hai, aur aakhri border par ya usse upar wala ghar aakhri group mein. Agar ek hi border bache, to har ghar group `0` mein hai.

Do arrays return karo: bache hue borders badhte kram mein, aur `new` ki har value ka group, `new` ke kram mein.
