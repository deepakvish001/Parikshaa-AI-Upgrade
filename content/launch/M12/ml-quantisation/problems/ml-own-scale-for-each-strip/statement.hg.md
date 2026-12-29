Quantised weight matrix ko scales dene ke teen tareeke compare karo, `b` bits me, 0 beech wale ruler ke saath.

Ek ruler share karne wale numbers ke set ka ek scale hai, $\mathrm{top} = 2^{b-1} - 1$ ke saath:

$$\mathrm{scale} = \frac{\max |w|}{\mathrm{top}}$$

$$\mathrm{back} = \mathrm{scale} \cdot \text{round}(w / \mathrm{scale})$$

Ek bahut bada weight apne set ka scale chauda kar deta hai, to paas ke chhote weights baareeki kho dete hain. Teen tareeke:

1. **whole**: matrix ke saare numbers ek scale share karte hain;
2. **row**: har row ka apna scale;
3. **group**: har row baayein se `g` padosiyon ke groups me kat ti hai, har ek ka apna scale. Jab `g`, columns ko poora nahi baant ta to row ka aakhri group chhota hai. Group agli row me nahi jaata.

**`three_errors(W, b, g)` likho.** `W` `r` rows aur `c` columns wala 2-D float array hai. Teen errors isi order me return karo. Har error matrix ke **saare** `r * c` numbers par $(w - \mathrm{back})^2$ ka mean hai.

Jis set ke saare numbers 0 hon wo zeros padha jaata hai, to error nahi jodta. `round` exact half ko even number par bhejta hai, jaise `np.round`. `W` ko mat badalna.
