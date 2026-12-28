Ek word game mein computer ke paas har word ka score hai aur use agla word kismat se chunna hai, par koi bekaar word nahi. Wo is kram mein kaam karta hai.

1. **Shortlist.** Sabse zyada score wale `k` words rakho. Barabar score mein chhoti id pehle aati hai.
2. **Chances.** Sirf shortlist ke scores ko aise chances mein badlo jinka jod 1 ho:

$$q_i = \frac{\exp(s_i)}{\sum_{j \in \text{shortlist}} \exp(s_j)}$$

3. **Hisse ka cut.** Shortlist mein sabse bade chance se neeche ki taraf chalo aur chances jodte jao. Us pehle word par ruko jahan running total `p` ke **barabar ya zyada** ho. Wo word bhi rakha jaata hai; uske baad wale hat jaate hain. `p` 1 ho to poori shortlist rakhi jaati hai.
4. **Draw.** Bache words ke chances ko aise scale karo ki jod phir 1 ho. Diye gaye number $u$ ke liye, jahan $0 \le u < 1$, unhe usi kram mein jodo; chuna hua word wo pehla word hai jiska running total $u$ se **zyada** ho.

**`draw_from_shortlist(scores, k, p, u)` likho.** `scores` 1-D float array hai, `u` 1-D float array hai jisme har draw ka ek number hai. Har draw mein wahi bache hue words use hote hain. Teen cheezein return karo: kitne words bache, chuni hui ids ka array (ids 0 se shuru), aur un chune hue words ke aakhri chances ka array. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
