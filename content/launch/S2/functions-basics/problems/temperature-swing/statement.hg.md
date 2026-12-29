Tumhe `t` stations milte hain. Har station ki `n` temperature readings ek line me hain, aur readings **negative** bhi ho sakti hain. **Har station ka swing print karo: sabse badi reading minus sabse chhoti.**

Kuch baatein yaad rakho:

- Kisi station ki saari readings negative ho sakti hain, ya saari positive.
- Agar station me sirf ek reading ho, to sabse oonchi aur sabse neechi wahi reading hai, isliye swing 0 hai.
- Readings ko rakhne ki zaroorat nahi. Unhe ek-ek karke padho.

Isse teen functions se likho:

- `maxOfTwo(x, y)` do numbers me se bada lautata hai;
- `minOfTwo(x, y)` do numbers me se chhota lautata hai;
- `solve()` ek station sambhalta hai: `n` aur readings padhta hai, `maxOfTwo` aur `minOfTwo` se chalti hui sabse oonchi aur sabse neechi value rakhta hai, aur swing print karta hai. Tumhara `main` `t` padhta hai aur `solve()` ko `t` baar bulata hai.
