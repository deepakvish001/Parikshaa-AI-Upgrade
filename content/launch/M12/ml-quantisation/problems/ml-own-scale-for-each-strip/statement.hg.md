Ek weight matrix ko `b` bits mein aise ruler se store karte hain jiske beech mein 0 hai. Jo numbers ek ruler baantte hain unka ek hi scale hota hai, $\mathrm{top} = 2^{b-1} - 1$ ke saath:

$$\mathrm{scale} = \frac{\max |w|}{\mathrm{top}}$$

$$\mathrm{back} = \mathrm{scale} \cdot \text{round}(w / \mathrm{scale})$$

Ek bahut bada weight apne poore set ka scale chauda kar deta hai, aur uske paas ke chhote weights apni baareeki kho dete hain. Isliye hum chhote sets le sakte hain. Teen tareeke compare karo:

1. **whole**: matrix ke saare numbers ka ek hi scale;
2. **row**: har row ka apna scale;
3. **group**: har row ko baayein se `g` padosiyon ke groups mein kaato, aur har group ka apna scale ho. Agar `g` columns ki ginti ko poora divide nahi karta, to row ka aakhri group chhota hota hai. Group kabhi agli row mein nahi jaata.

**`three_errors(W, b, g)` likho.** `W` 2-D float array hai jisme `r` rows aur `c` columns hain. Teeno errors isi kram mein return karo. Har error matrix ke **saare** `r * c` numbers par $(w - \mathrm{back})^2$ ka mean hai.

Jis set mein har number 0 hai wo zeros hi wapas padha jaata hai, isliye wo koi error nahi jodta. `round` theek aadhe ko even number par bhejta hai, jaise `np.round` karta hai. `W` ko mat badalna.
