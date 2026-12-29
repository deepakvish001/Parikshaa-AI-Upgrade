Tumhe har match ka **margin** milta hai: jeet positive, haar negative, aur **draw 0** hai. Do lists banao, **jeet** ke margins aur **haar** ke margins, dono match ke order me. **Draw kisi list me nahi jaata.**

**Line 1 par jeet ke margins aur line 2 par haar ke margins print karo.** Koi list khaali ho to uski line par word `EMPTY` print karo.

Do functions likho:

- `splitBySign(v, pos, neg)` ko margins ki list `v` aur do khaali lists milti hain. Ye har positive value ko `pos` ke ant me aur har negative value ko `neg` ke ant me jodta hai. 0 kisi me nahi jaata. Lists is tarah bheji jaati hain ki function caller ki lists badle (C++ me, reference se).
- `lineOf(w)` ek output line ka text lautata hai: `w` ki values single spaces ke saath, ya `EMPTY` agar `w` me koi value na ho.
