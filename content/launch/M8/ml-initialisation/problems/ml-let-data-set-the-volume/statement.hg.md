Concert se pehle sound engineer band se ek chhota tukda bajwata hai aur har microphone ke liye ek volume knob aur ek level knob set karta hai. Hum network ke saath yahi karte hain: asli data ka ek batch har unit ke do knobs set karta hai, training se pehle.

Network mein `L` layers hain. Rows samples hain. Pehli layer ka input batch hai, $H_0 = X$. Layer $l$ mein diye gaye weights $W_l$ (shape `(units in, units out)`) aur uske units ke knobs aise kaam karte hain:

$$Z_l = H_{l-1} W_l, \qquad Y_l = Z_l \odot s_l + b_l, \qquad H_l = \max(Y_l, 0)$$

Nishaan $\odot$ ka matlab hai entry by entry: $Z_l$ ka har column, yaani ek unit, $s_l$ ke apne scale se multiply hota hai, aur $b_l$ ka apna shift usme judta hai. Max bhi entry by entry hai.

Saare $s_l$ aur $b_l$ aise chuno ki batch `X` ke liye **har** $Y_l$ ke har column ka mean 0 aur variance 1 ho. Variance ka divisor $n$ hai, yaani rows ki ginti, aur har scale positive hai.

Jis unit ke $Z_l$ wale column ka standard deviation `0.000001` se kam ho, wo **constant** maana jaata hai. Koi scale uski madad nahi kar sakta: uska scale `1` hai, aur uska shift $Y_l$ ke us column ko zero bana deta hai.

Phir knobs wahin rehte hain aur ek doosra batch, `fresh`, network se guzarta hai. $Y_{L}$ ko dekho, yaani max se pehle aakhri layer ka output.

**`set_the_volume(X, weights, fresh)` likho.** `weights` `L` float arrays ki list hai. Teen cheezein return karo: ek list jisme har layer ke liye 1-D arrays ka ek pair `(s, b)` ho; `fresh` ke liye $Y_{L}$ ki saari entries ka mean; aur unka standard deviation (divisor: entries ki ginti). Inputs ko mat badalna.
