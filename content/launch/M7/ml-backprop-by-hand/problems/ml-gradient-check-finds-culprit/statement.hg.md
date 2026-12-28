Meera ne ek chhote network ka backward pass haath se likha. Use lagta hai ki usme ek number galat ho sakta hai. Uska code padhe bina bhi pata chal sakta hai: har parameter ko thoda sa ghumao aur loss ko dekho.

Batch `X` ka shape `(n, d)` hai, har example ki ek row, aur targets `Y` ka shape `(n, k)` hai. Network ye hai

$$H = \tanh(X W_1 + b_1), \quad P = H W_2 + b_2$$

`W1` ka shape `(d, h)`, `b1` ka `(h,)`, `W2` ka `(h, k)` aur `b2` ka `(k,)` hai. Loss $L$ ek row ke `k` outputs par squares $(P - Y)^2$ jodta hai aur phir **`n` rows ka mean** leta hai.

Parameters mein se kisi ek number $w$ ke liye baaki sab ko waisa hi rakho aur naapo

$$g = \frac{L(w + \epsilon) - L(w - \epsilon)}{2 \epsilon}$$

Ise **central difference** kehte hain: loss ka slope, $w$ ke dono taraf se dekha hua. Yahan $\epsilon$ (`eps`) ek chhota kadam hai jo input mein diya hai. Agar Meera $w$ ka gradient $c$ batati hai, to uska **relative error** hai

$$r = \frac{|g - c|}{\max(|g|, |c|, 0.001)}$$

**`find_culprit(X, Y, params, claimed, eps, limit)` likho.** `params` aur `claimed` dictionaries hain jinki keys `"W1"`, `"b1"`, `"W2"`, `"b2"` hain; bataye gaye gradient ka shape uske parameter jaisa hi hai. Sabse bade $r$ wali entry dhoondho aur teen cheezein return karo: uske array ka naam, uski jagah tuple mein (matrix mein `(row, column)`, bias mein `(position,)`, ginti 0 se) aur $r$. Agar sabse bada $r$ `limit` se upar nahi hai, to `"none"`, khaali tuple `()` aur wahi sabse bada $r$ return karo. Inputs jaise mile the waise hi chhodna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
