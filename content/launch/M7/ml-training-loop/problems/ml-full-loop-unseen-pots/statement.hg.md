Labelled matkon par chhota neural network train karo aur predict karo ki kaunse naye matke chatkenge (1) ya nahi (0).

Har matke ke das numbers hain, is order mein: bhatti ki garmi, mitti mein bacha paani (percent), deewar ki motai (mm), sukhane ke din, wazan (kg), mitti mein ret (percent), bhatti mein ghante, hawa ki nami (percent), ret ke daane ka size (mm), thanda hone ki speed (degrees an hour).

Har bhatti ka apna chhupa rule hai, aur wo seedha nahi. Tumhe training aur validation matke labels ke saath milte hain, aur naye matke bina labels ke. Badi bhattiyon mein lagbhag 25 mein se 1 label galat hai; naye matke asli sach se jaanche jaate hain.

**`learn_and_tell(X, y, Xv, yv, Xnew)` likho.** `X` aur `Xv` `(n, 10)` aur `(v, 10)` shape ke float arrays hain, `y` aur `yv` mein 0 aur 1, aur `Xnew` ka shape `(m, 10)`. Ek hidden layer wala network zero se train karo, sirf NumPy se, aur `m` values 0 ya 1 return karo.

**Bar:** har case mein kam se kam **84 percent** naye matke sahi hon. Badi bhattiyon mein seedhi line aadhe se thode hi zyada paati hai, aur sabse milte julte matkon ka vote lagbhag 4 mein se 3.

Width, shuru ke weights, rate, batches, epochs aur rukne ka waqt tum chuno. Jo chahiye:

$$h = \tanh(x W + b), \qquad s = h \cdot u + c, \qquad p = \frac{1}{1 + e^{-s}}$$

$$\text{loss} = -\frac{1}{|B|} \sum_{i \in B} \left( y_i \log p_i + (1 - y_i) \log(1 - p_i) \right), \qquad \frac{\partial\, \text{loss}}{\partial s_i} = \frac{p_i - y_i}{|B|}$$

Yahan $x$ ek matka hai, $W$, $b$, $u$, $c$ weights hain ($k$ hidden units ho to $W$ $10 \times k$ hai, $b$ aur $u$ mein $k$ numbers, $c$ ek number), aur $B$ ek batch. Fixed seed lo, taaki do runs ek hi jawab dein. Das numbers mein se koi ek kisi bhatti ke saare matkon mein same ho sakta hai, aur kuch bhattiyon mein koi matka nahi chatakta.
