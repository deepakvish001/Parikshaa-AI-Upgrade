`n` gaon hain. Har `i ≥ 2` ke liye ek raasta gaon `i` ko ek purane gaon `par[i]` se jodta hai, jiska number chhota hai, to kisi bhi do gaon ke beech theek ek route hai. `i` aur `par[i]` ke beech ka raasta chalne me `len[i]` minute lagte hain.

Ek warning kisi gaon me minute `0` par shuru hoti hai. Jis gaon ke paas wo hai wo use padosiyon ko **runners se, ek ke baad ek** bhejta hai:

- ek runner ko samjhane me theek **1 minute** lagta hai, aur ek baar me ek hi runner ko samjhaya ja sakta hai;
- runner raasta chalta hai, tab tak agle ko samjhaya jaata hai;
- to agar gaon ko warning minute `t` par mili, to uska k-th runner padosi tak minute `t + k + walking time` par pahunchta hai;
- wo padosi phir apne doosre padosiyon ke saath yahi karta hai.

Har gaon runners ka order sabse accha chunta hai. **Har gaon `s` ke liye batao ki warning `s` se shuru ho to sabse jaldi kis minute tak saare gaon tak pahunchti hai.**

Function `warningTimes(n, par, len)` likho (Python aur C me: `warning_times`) jo `s = 1, 2, ..., n` ke `n` jawab lautaye.
