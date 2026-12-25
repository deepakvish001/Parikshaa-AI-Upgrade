Control tower point `(0, 0)` par khada hai. Plane `i` point `(x_i, y_i)` par hai aur uski priority `w_i` hai.

Tower ke paas **do** radar beams hain. Har beam aasmaan ka ek chauthai hissa cover karti hai: wo saare points jinki tower se direction theek 90 degree ke angle ke andar ho, dono kinare shamil. Range ki koi limit nahi. Har beam ko kisi bhi direction me ghumaya ja sakta hai, aur dono beams overlap kar sakti hain.

**Kam se kam ek beam me aane wale planes ki priority ka sabse bada total nikaalo.** Dono beams me aane wala plane ek hi baar gina jaata hai.

Function `bestTwoBeams(planes)` likho (Python aur C me: `best_two_beams`) jo total lautaye.
