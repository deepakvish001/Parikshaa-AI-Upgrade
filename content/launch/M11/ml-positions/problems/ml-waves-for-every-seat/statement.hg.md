`n` seats (positions) ke liye sinusoidal positional encoding ki rows banao: text ki har jagah ko waves ki apni row milti hai, bina training ke.

Row me `d` columns hain, aur `d` **even** hai. Columns pairs me chalte hain, `k = 0, 1, ..., d/2 - 1`. Seat `p` ke liye pair `k` me ek hi angle ka sine aur cosine hota hai:

$$T_{p,\,2k} = \sin\left(\frac{p}{base^{2k/d}}\right) \qquad T_{p,\,2k+1} = \cos\left(\frac{p}{base^{2k/d}}\right)$$

To columns 0, 2, 4, ... sines hain, columns 1, 3, 5, ... cosines, aur har agla pair dheere lehrata hai. Angles radians me hain.

**`seat_waves(n, d, start, base)` likho.** `(n, d)` shape ka float64 array return karo: uski pehli row seat `start` ki, agli seat `start + 1` ki, aur aage, kul `n` seats. Seats 0 se gine jaate hain, aur `start` das lakh tak ho sakta hai, isliye poora kaam float64 me karo.

Function ke aas paas ka program cases padhta hai aur table print karta hai.
