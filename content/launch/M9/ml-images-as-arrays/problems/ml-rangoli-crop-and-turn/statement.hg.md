Diwali ke contest se pehle har rangoli photo ko kaata, mirror kiya, ghumaya aur frame kiya jaata hai. Order zaroori hai: pehle kaat kar baad mein ghumana, pehle ghumane jaisa nahi hai.

Photo `(H, W, C)` shape ka array hai: upar se neeche `H` rows, baayein se daayein `W` columns, aur har pixel ke `C` numbers (grey ke liye 1, colour ke liye 3). Ek pixel ke numbers hamesha saath rehte hain.

**`edit_photo(photo, steps)` likho.** `steps` tuples ki list hai. Unhe ek ke baad ek karo, har step pichhle ke result par, aur aakhri photo return karo. Steps chaar tarah ke hain:

- `("crop", top, left, h, w)`: sirf `h` rows aur `w` columns ka wo box rakho jiska upar baayein wala pixel row `top`, column `left` par hai. Ginti 0 se shuru hoti hai, **is waqt ki** photo mein. Box hamesha andar aata hai.
- `("mirror",)`: left aur right badal do, jaise deewar ke sheeshe mein. Pehla column aakhri ban jaata hai.
- `("turn", k)`: photo ko `k` quarter turns **clockwise** ghumao. `k` negative ho to ulti taraf ghumao. Ek clockwise turn ke baad sabse upar ki row sabse daayein ka column ban jaati hai. `k = 0` kuch nahi badalta.
- `("pad", p, v)`: chaaron taraf `p` pixels chauda frame lagao. Frame ka har number `v` hai.

Agar `steps` khaali hai, to photo ko waise hi return karo. Input `photo` ko mat badalna.

Function ke aas paas ka program cases padhta hai aur aakhri photos print karta hai.
