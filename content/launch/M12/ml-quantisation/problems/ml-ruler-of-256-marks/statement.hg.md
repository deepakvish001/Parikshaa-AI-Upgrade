Model ka har number 4 bytes leta hai. Memory bachane ke liye hum numbers par **256 nishaan wala ruler** rakhte hain, aur har number ke liye sirf uska sabse paas wala nishaan store karte hain: 0 se 255 tak ka ek whole number, jo ek byte mein aa jaata hai.

Ruler data se banta hai. $lo$ sabse chhoti value hai aur $hi$ sabse badi, par ruler mein 0 hamesha hona chahiye: agar $lo$ 0 se upar hai to $lo = 0$ lo, aur agar $hi$ 0 se neeche hai to $hi = 0$ lo.

$$scale = \frac{hi - lo}{255}$$

$$zero = \text{round}(-lo / scale)$$

**Scale** do nishaanon ke beech ka gap hai. **Zero point** $zero$ wo nishaan hai jiska matlab theek 0 hai. Value $x$ ka code ye hai

$$code = \text{round}(x / scale) + zero$$

aur 0 se neeche ka code 0 ban jaata hai, 255 se upar ka code 255. Code ko wapas padhne par milta hai

$$back = (code - zero) \cdot scale$$

**`ruler_codes(x)` likho.** `x` 1-D float array hai. Chaar cheezein return karo: scale, zero point, codes ka array aur wapas padhi hui values ka array. Agar har value 0 hai, to scale 1 aur zero point 0 lo.

`round` sabse paas ke whole number par jaata hai, aur theek aadha ho to even wale par, jaise `np.round` karta hai. Tests mein theek aadha kabhi nahi aata, na codes mein, na zero point mein. `x` ko mat badalna.
