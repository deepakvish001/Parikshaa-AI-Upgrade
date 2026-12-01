Coach Sunita Nagpur me apne school ki kho-kho team ka record rakhti hai. Har match ke liye wo ek number likhti hai: **margin**, yaani hamare points minus doosri team ke points. Jeet ek positive margin hai, haar ek negative margin, aur **draw 0** hai.

School magazine ke liye use do lists chahiye: **jeet** ke margins aur **haar** ke margins, dono matches ke kram me. **Draw kisi bhi list me nahi jaata.**

**Line 1 par jeet ke margins aur line 2 par haar ke margins print karo.** Agar koi list khaali ho, to uski line par shabd `EMPTY` print karo.

Do functions likho:

- `splitBySign(v, pos, neg)` ko margins ki list `v` aur do khaali lists milti hain. Ye har positive value ko `pos` ke ant me aur har negative value ko `neg` ke ant me jodta hai. 0 kisi me nahi jaata. Lists is tarah bheji jaati hain ki function caller ki lists badle (C++ me, reference se).
- `lineOf(w)` ek output line ka text lautata hai: `w` ki values single spaces ke saath, ya `EMPTY` agar `w` me koi value na ho.
