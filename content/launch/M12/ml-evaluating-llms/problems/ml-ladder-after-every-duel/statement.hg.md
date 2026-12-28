Ek cab app apne `n` chat helpers ki ek **seedhi** rakhti hai. Sab `start` rating se shuru karte hain. Phir ek ke baad ek muqable hote hain: rider do replies dekhta hai aur behtar wala chunta hai. Pehli seat wale reply ko thoda fayda hota hai, `seat` rating points ke barabar.

Jab helper $a$ (pehli seat) helper $b$ (doosri seat) se milta hai, to seedhi ko ummeed hai ki daav par lage ek point ka itna hissa $a$ lega:

$$E_a = \frac{1}{1 + 10^{(R_b - R_a - \text{seat}) / 400}} \qquad E_b = 1 - E_a$$

Jeetne wala sach mein $S = 1$ leta hai aur haarne wala $S = 0$; tie mein dono $S = 0.5$ lete hain. Phir muqabla **dono ki rating ek hi pal mein** badalta hai:

$$R_a \leftarrow R_a + \text{step} \cdot (S_a - E_a) \qquad R_b \leftarrow R_b + \text{step} \cdot (S_b - E_b)$$

Baad wala muqabla unhi ratings se shuru hota hai jo pehle wale chhod gaye. Bonus `seat` sirf $E_a$ aur $E_b$ ke andar aata hai; wo kisi rating mein joda nahi jaata.

Editor wala program chalta hai, par team ne do baatein dekhi hain. Saari ratings ka sum hamesha `n · start` rehna chahiye, phir bhi wo khisakta jaata hai. Aur jab barabar rating wale do helpers `seat = 0` ke saath baar baar tie karte hain, to dono neeche jaate hain.

**`ladder(n, duels, start, step, seat)` ko theek karo.** `duels` ek integer array hai, shape `(m, 3)`; ek row mein `a`, `b` aur result hai: pehli seat jeeti to `1`, doosri seat jeeti to `2`, tie ho to `0`. Aakhri muqable ke baad ki `n` ratings return karo. Inputs ko mat badalna.
