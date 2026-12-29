**`ladder(n, duels, start, step, seat)` theek karo**, jo `n` chat helpers ki Elo ratings rakhta hai. Saari ratings ka jod hamesha `n · start` rehna chahiye, par wo hatta jaata hai. Aur barabar rating wale do helpers `seat = 0` par baar baar tie karein to dono neeche jaate hain.

Sabki rating `start` se shuru hoti hai. Duels ek ke baad ek aate hain: rider do jawab dekhkar behtar chunta hai. Pehli seat ko `seat` rating points ka faayda hai. Jab helper $a$ (pehli seat) helper $b$ (doosri seat) se mile, to daao par lage ek point ka itna hissa $a$ ko milne ki ummeed hai:

$$E_a = \frac{1}{1 + 10^{(R_b - R_a - \text{seat}) / 400}} \qquad E_b = 1 - E_a$$

Jeetne wala asal me $S = 1$ aur haarne wala $S = 0$ leta hai; tie me dono $S = 0.5$. Phir duel **dono** ki ratings **usi moment** hilata hai:

$$R_a \leftarrow R_a + \text{step} \cdot (S_a - E_a) \qquad R_b \leftarrow R_b + \text{step} \cdot (S_b - E_b)$$

Baad wala duel pehle walon ki chhodi ratings se shuru hota hai. Bonus `seat` sirf $E_a$ aur $E_b$ ke andar lagta hai; rating me kabhi nahi judta.

`duels` `(m, 3)` shape ka integer array hai; row me `a`, `b` aur result: pehli seat jeeti to `1`, doosri to `2`, tie ke liye `0`. Aakhri duel ke baad ki `n` ratings return karo. Inputs ko mat badalna.
