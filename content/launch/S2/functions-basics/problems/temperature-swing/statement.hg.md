Tenzin Shimla me apne school ka weather club chalati hai. Sardi ke har din club, state ke chhote hill stations se har ghante ke taapmaan ki readings jama karta hai. Oonche gaon me aksar poore din zero se neeche rehta hai, isliye reading **negative** bhi ho sakti hai.

Har station ke liye Tenzin ko din ka **swing** chahiye: **sabse oonchi reading minus sabse neechi reading**.

Tumhe `t` stations milte hain. Har station ke liye ek line par `n` readings milti hain. **Har station ka swing print karo.**

Kuch baatein yaad rakho:

- Kisi station ki saari readings negative ho sakti hain, ya saari positive.
- Agar station me sirf ek reading ho, to sabse oonchi aur sabse neechi wahi reading hai, isliye swing 0 hai.
- Readings ko rakhne ki zaroorat nahi. Unhe ek-ek karke padho.

Isse teen functions se likho:

- `maxOfTwo(x, y)` do numbers me se bada lautata hai;
- `minOfTwo(x, y)` do numbers me se chhota lautata hai;
- `solve()` ek station sambhalta hai: `n` aur readings padhta hai, `maxOfTwo` aur `minOfTwo` se chalti hui sabse oonchi aur sabse neechi value rakhta hai, aur swing print karta hai. Tumhara `main` `t` padhta hai aur `solve()` ko `t` baar bulata hai.
