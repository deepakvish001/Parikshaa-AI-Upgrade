Sonipat ke paas ek nahar ke kinaare ke har gaon ki ek kabaddi team hai. `n` teams gaon ke kram me ek line me khadi hain, aur team `i` ki **taaqat** `a[i]` hai. Panchayat ek badi district team chahti hai, to teams step by step **alliances** me judti hain.

Shuru me har team apna alliance hai. Ek step me do alliances jo line me **ek doosre ke bagal** me hain, ek me jud jaate hain. Judne se pehle wo ek dostana match khelte hain, aur panchayat uska inaam deti hai:

`prize = (the strongest team in the left alliance) × (the strongest team in the right alliance)`.

Juda hua alliance line me unki jagah le leta hai. Steps tab tak chalte hain jab tak sirf **ek** alliance na bache. Panchayat har step par chun sakti hai ki kaunsa padosi pair jude.

**Sabse kam sambhav total inaam print karo.** Sirf ek team ho to kuch nahi judta, aur total `0` hai.

Udaharan ke liye, taaqat `6 2 4 5` ke saath ek sabse sasta plan hai: `2` `4` se judta hai (inaam `2 × 4 = 8`), phir wo alliance `5` se judta hai (uski sabse taaqatwar team `4` hai, to inaam `4 × 5 = 20`), aur aakhir me `6` baaki se judta hai (`6 × 5 = 30`). Total `58` hai, aur koi plan isse sasta nahi.

Function `leastPrize(a)` likho, jo sabse kam total lautata hai. Python aur C me naam `least_prize` hai. `100000` tak teams ke saath plans ek-ek karke aazmana namumkin hai, aur teams ke saare stretches par dynamic program bhi bahut dheema hai.
