Agla word top-k aur phir top-p (nucleus) filtering se sample karo, taaki bewakoofi wala word kabhi na nikle. Isi order me karo.

1. **Shortlist.** Sabse bade scores wale `k` words rakho. Barabar scores me chhoti id pehle.
2. **Chances.** Sirf shortlist ke scores ko chances me badlo jinka jod 1 ho:

$$q_i = \frac{\exp(s_i)}{\sum_{j \in \text{shortlist}} \exp(s_j)}$$

3. **Share cut.** Shortlist ko sabse badi chance se neeche jao aur chances jodo. Pehle us word par ruko jahan running total **kam se kam** `p` ho jaaye. Wo word bhi rakho; uske baad wale hata do. `p` 1 ho to poori shortlist rakhi jaati hai.
4. **Draw.** Rakhe words ki chances scale karo taaki jod phir 1 ho. Diye number $u$ ($0 \le u < 1$) ke liye unhe usi order me jodo; draw hua word pehla wo hai jiska running total $u$ **se bada** hai.

**`draw_from_shortlist(scores, k, p, u)` likho.** `scores` 1-D float array hai, `u` 1-D float array jisme har draw ka ek number. Har draw wahi rakhe words use karta hai. **Teen cheezein return karo:** kitne words rakhe, draw hui ids ka array (ids 0 se), aur un draw words ki final chances ka array. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
