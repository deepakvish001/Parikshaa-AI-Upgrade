Wo stars predict karo jo ek member bina dekhi film ko deta. Members 1 se 5 stars likhte hain, aadhe stars bhi chalte hain.

Kuch members udaar hain, kuch sakht, kuch films lagbhag sabko pasand, aur **koi film ittefaq se nahi chunta**: kuch data sets mein sakht members zyada tar achhi films par jaate hain aur udaar wale buri jhelte hain.

**`guess_stars(member, film, stars, n_members, n_films, ask_member, ask_film)` likho.** Pehle teen bhare cards ke 1-D arrays; aakhri do guess karne wale jode. **Har jode ka ek number return karo.** Poochhe gaye member ya film ka **koi card na** bhi ho.

Tumhare guesses $\hat r_i$ aur asli stars $r_i$ ke saath:

$$\text{RMSE} = \sqrt{\frac{1}{q} \sum_{i=1}^{q} (\hat r_i - r_i)^2}$$

Test tab pass hota hai jab RMSE **zyada se zyada `bar`** ho, jo input mein hai. Sabse chhote tests chhodkar na overall average bar tak pahunchta hai na film ka apna average. Koi bhi kaafi tez tareeka chalta hai; random numbers ki zaroorat nahi.
