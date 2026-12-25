School ke annual day par kursiyan `rows` rows aur `cols` columns me lagi hain, aur har kursi par ek token number hai. Ek volunteer kursiyon par **ghera dar ghera** chalta hai. Ghera 1 hall ka bahari border hai, ghera 2 uske andar bachi kursiyon ka border, aur aise hi jab tak koi kursi na bache.

Har ghere me wo uski upar-baayi kursi se shuru karta hai. Ghere 1, 3, 5, ... me wo **clockwise** chalta hai (pehle daayi taraf). Ghere 2, 4, 6, ... me wo **anticlockwise** chalta hai (pehle neeche). Agar ghera sirf ek row hai to wo use baaye se daaye chalta hai. Agar sirf ek column hai to upar se neeche. Har kursi par theek ek baar jaata hai.

Chalte hue wo kursiyan ginta hai, aur **naye ghere par ginti dobara shuru nahi hoti**. Apne raaste ki kursi number `k`, `2k`, `3k`, ... ka token wo utha leta hai. **Uthaye gaye token kram se batao.**

Function `prizeTokens(grid, k)` likho (Python aur C me: `prize_tokens`) jo ye list lautaye.
