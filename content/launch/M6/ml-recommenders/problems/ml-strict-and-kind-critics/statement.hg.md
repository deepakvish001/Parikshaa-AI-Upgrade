Har critic ka apna average hatakar, sehmat critics se missing stars guess karo. Ek critic kabhi 3 se zyada stars nahi deta aur doosra kabhi 4 se kam nahi. Table mein har critic ki row, har film ka column, bina rating `0`.

$\bar r_u$ $u$ ke sach mein diye stars ka average, $d_{vj} = r_{vj} - \bar r_v$ film $j$ par $v$ ka **deviation**, aur $C$ wo films jo dono ne rate ki:

$$s(u, v) = \frac{\sum_{j \in C} d_{uj} \, d_{vj}}{\sqrt{\sum_{j \in C} d_{uj}^2} \cdot \sqrt{\sum_{j \in C} d_{vj}^2}}$$

$C$ khaali ho ya neeche wala 0 ho to ye 0. **Har $s$ ko 9 decimals tak round karo** aur aage wahi use karo.

Film $f$ aur critic $u$ ke liye: jinhone **$f$ rate ki** aur $s(u, v) > 0$ hai, unme sabse bade $s$ wale `k` lo (kam hon to sab; barabar $s$: chhoti row pehle). Ye $N$ hon to:

$$\hat r_{uf} = \bar r_u + \frac{\sum_{v \in N} s(u, v) \, d_{vf}}{\sum_{v \in N} s(u, v)}$$

$N$ khaali ho to guess $\bar r_u$. $u$ ne kuch rate na kiya ho to table ke **saare** stars ka average. Aakhir mein 1 se neeche wala guess 1 ban jaata hai aur 5 se upar wala 5.

**`guess_stars(ratings, critic, film, k)` likho.** `ratings` 2-D integer array; `critic`, `film` 1-D arrays, har sawaal ki ek entry. **Guesses ka 1-D array return karo.** Inputs mat badalna.
