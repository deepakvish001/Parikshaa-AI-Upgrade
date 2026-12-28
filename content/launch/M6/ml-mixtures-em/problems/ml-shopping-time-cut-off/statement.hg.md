Ek guard naapta hai ki har shopper mall mein kitne minute rukti hai. Kuch shoppers ka poora time $x$ **pata** hai. Baaki guard ki shift khatam hone par andar hi thi, isliye unke baare mein sirf itna pata hai ki time `c` minute se **zyada** tha. Har shopper ka apna `c` hai.

Hum maante hain ki times ek normal curve par hain, mean $\mu$ aur standard deviation $\sigma$ ke saath. `c` ko asli time maan lena, ya un shoppers ko chhod dena, mean ko chhota kar deta hai. Isliye ek andaaze se shuru karke use rounds mein behtar karte hain. Ek round, abhi ke $\mu, \sigma$ se agle tak:

1. Jis shopper ka time $c$ se zyada hai, uska chhupa hua $x$ abhi ki normal curve par hai jo $x > c$ **tak seemit** hai. Neeche ke sab expected values $\mathbb{E}$ isi curve se hain. Pata time ke liye expected value wahi value hai.
2. Sab $n$ shoppers par naya mean hai
$$\mu' = \frac{1}{n} \sum_i \mathbb{E}[x_i]$$
3. Naya variance **naye** mean ke aas paas liya jaata hai, expected value mein curve abhi wali hi rehti hai:
$$v' = \frac{1}{n} \sum_i \mathbb{E}\left[(x_i - \mu')^2\right]$$
4. Agar $v'$ $10^{-6}$ se kam ho, to $10^{-6}$ lo. Phir $\sigma' = \sqrt{v'}$.

Aakhri round ke baad, final curve ka **score** guard ke likhe hue ka log chance (natural log) hai: pata times par $\log f(x)$ ka sum plus baaki par $\log P(X > c)$ ka sum, jahan $f$ normal density hai.

**`fit_cut_times(known, cuts, mu, sigma, rounds)` likho.** `known` mein poore times hain aur `cuts` mein `c` ki values; dono 1-D float arrays hain aur unmein se ek khaali ho sakta hai. Final `mu`, final `sigma` aur score return karo. Inputs ko mat badalna.

Tumhare paas NumPy aur Python ka `math` hai, jisme `math.erfc` hai. Dhyaan rakho: cut abhi ke mean se 100,000 standard deviations upar ho sakta hai, jahan $P(X > c)$ float ki pakad se bahut neeche hai, aur jawab phir bhi exact hona chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
