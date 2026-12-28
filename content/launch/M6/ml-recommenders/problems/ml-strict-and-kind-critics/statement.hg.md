Ek film magazine ke paas stars ka table hai: har row ek critic, har column ek film, aur `0` jahan critic ne abhi likha nahi. Ek critic kabhi 3 se zyada stars nahi deta, doosra kabhi 4 se kam nahi. Pehle ka 4 tareef hota, doosre ka 4 shikayat hai.

Magazine khaali stars ka andaza lagana chahta hai. Critic $u$ ke liye $\bar r_u$ un stars ka average hai jo $u$ ne sach mein diye, aur $d_{vj} = r_{vj} - \bar r_v$ film $j$ par critic $v$ ka **deviation** hai. $C$ wo films hain jinhe $u$ aur $v$ dono ne rate kiya. Do critics ki samaanta hai

$$s(u, v) = \frac{\sum_{j \in C} d_{uj} \, d_{vj}}{\sqrt{\sum_{j \in C} d_{uj}^2} \cdot \sqrt{\sum_{j \in C} d_{vj}^2}}$$

Jab $C$ khaali ho ya neeche 0 ho, tab ye 0 hai. **Har $s$ ko 9 decimals tak round karo** aur aage wahi rounded value lo.

Critic $u$ ke liye film $f$ ka andaza: jin critics ne **$f$ ko rate kiya** aur jinka $s(u, v) > 0$ hai, unmein se sabse bade $s$ wale `k` lo (kam hon to sab; $s$ barabar ho to chhota row number pehle). $N$ yahi critics hain, to

$$\hat r_{uf} = \bar r_u + \frac{\sum_{v \in N} s(u, v) \, d_{vf}}{\sum_{v \in N} s(u, v)}$$

Agar $N$ khaali hai, to andaza $\bar r_u$ hai. Agar $u$ ne kuch bhi rate nahi kiya, to andaza table ke **saare** stars ka average hai. Ant mein 1 se kam andaza 1 ban jaata hai aur 5 se zyada wala 5.

**`guess_stars(ratings, critic, film, k)` likho.** `ratings` 2-D integer array hai; `critic` aur `film` 1-D arrays hain, har sawaal ki ek entry. Andazon ka 1-D array return karo. Inputs ko mat badalna.
