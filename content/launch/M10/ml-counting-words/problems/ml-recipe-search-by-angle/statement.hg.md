Koi recipe book mein "paneer pepper gravy" likhta hai. Sabse achhi recipe sabse lambi wali nahi hoti, aur "salt" word, jo har recipe mein hai, uska asar na ke barabar hona chahiye. Isliye har recipe weights ki ek row banti hai, aur search wo row dhoondhta hai jo sawaal ki hi **disha** mein ishaara karti hai.

`recipes[d, w]` batata hai ki word $w$ recipe $d$ mein kitni baar hai. $N$ recipes hon, jinme se $n_w$ mein word $w$ kam se kam ek baar ho, to word ko ye **rarity** milti hai

$$r_w = \ln \frac{N + 1}{n_w + 0.5}$$

aur jis text mein word $c$ baar hai, us text mein uska weight $\ln(1 + c) \cdot r_w$ hai. Saare logs natural hain. Sawaalon ko weights isi tarah milte hain, **wahi** $r_w$ lekar: sawaal $N$ ya $n_w$ mein nahi gine jaate. Jo word kisi recipe mein nahi, uska $n_w = 0$ hai.

Sawaal $q$ aur recipe $x$, dono weights ki rows, inka match unke beech ke angle ka cosine hai:

$$\cos(q, x) = \frac{\sum_w q_w x_w}{\|q\| \cdot \|x\|}$$

jahan $\|x\|$ squares ke sum ka root hai. Agar dono mein se ek row poori zeros hai, to match 0 hai.

**`search_book(recipes, questions, k)` likho.** `recipes` ki shape $(N, V)$ hai aur `questions` ki $(Q, V)$, dono mein whole-number counts hain. `k` aur $N$ mein se jo chhota ho use $m$ maano. $(Q, m)$ shape ke do arrays return karo: har sawaal ke liye sabse bade match wali recipes ke numbers, sabse achha pehle, aur unke matches. Compare karne se pehle matches ko 9 decimals tak round karo; tab barabar hon to chhota recipe number pehle aata hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
