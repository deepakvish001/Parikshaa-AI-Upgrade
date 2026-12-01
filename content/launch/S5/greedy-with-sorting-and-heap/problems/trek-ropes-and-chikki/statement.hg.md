Kabir Himachal me school trek par hai. Raaste me `n` camps ek line me hain, 0 se numbered. Camp `i` `h[i]` metre ki unchai par hai. Kabir camp 0 se shuru karta hai aur camp-dar-camp chalta hai, hamesha agle camp par.

**Neeche** jaana ya barabar rehna muft hai. Camp `i` se camp `i + 1` par **upar** jaana `d = h[i + 1] - h[i]` metre ki chadhai hai, aur Kabir ko iske liye do me se ek tareeke se chukana padta hai:

- **ek fixed rope** use karo: tab chadhai me koi energy nahi lagti, par har rope sirf ek baar use ho sakti hai, aur uske paas `k` ropes hain;
- ya apni chikki bars se **`d` units energy** kharch karo, jo kul `E` units deti hain.

Wo har chadhai ke liye chun sakta hai, aur use pehle se tay nahi karna padta. **Har trek ke liye us sabse door camp ka index print karo jahan tak Kabir pahunch sakta hai.** Agar wo aakhri camp tak pahunch sakta hai, to `n - 1` print karo.

Jis chadhai ka wo bhugtaan nahi kar sakta, wo use rok deti hai: wo usse pehle wale camp par reh jaata hai. Wo kabhi koi camp nahi chhodta.

`t` treks hain (test cases). Function `farthestCamp(h, k, E)` likho (Python aur C me: `farthest_camp`) jo ek trek ka jawab lautaye. Kul energy `10^14` tak ja sakti hai, jo 32-bit integer me nahi aati.
