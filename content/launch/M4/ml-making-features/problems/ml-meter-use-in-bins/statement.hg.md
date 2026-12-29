Gharon ko lagbhag barabar size ke usage groups mein daalo: borders pichhle saal ke gharon se lo aur naye gharon par lagao.

**`use_in_bins(old, new, q)` likho.** `old` aur `new` poore units ke 1-D float arrays hain, sorted nahi, aur `q` maange gaye groups ki ginti hai.

**Borders.** `old` ko badhte kram mein sort karo aur jagah 0 se gino, to $n$ values mein $s_0$ sabse chhoti aur $s_{n-1}$ sabse badi hai. Border $i$, $i = 0, 1, \dots, q$ ke liye, jagah $p_i$ par hai. $k$ agar $p_i$ ka poora hissa hai, to border $b_i$ hai

$$p_i = \frac{i \cdot (n - 1)}{q}, \qquad b_i = s_k + (p_i - k) \cdot (s_{k+1} - s_k)$$

aur $p_i$ poora number ho to $b_i = s_k$. Har border ko 6 decimals tak round karo, taaki chhoti machine error se koi ghar na khiske. Kuch borders barabar hon to unme se **sirf ek** rakho. Isliye groups `q` se kam ho sakte hain.

**Groups** `0` se numbered hain; group $j$ bache borders ke border $j$ aur border $j + 1$ ke beech hai.

- Do groups ke beech ke border par theek baitha ghar **upar wale** group ka hai.
- Pehle border par ya neeche wala ghar pehle group mein, aakhri border par ya upar wala aakhri group mein.
- Sirf ek border bache to har ghar group `0` mein.

**Do arrays return karo:** bache borders badhte kram mein, aur `new` ki har value ka group, `new` ke kram mein.
