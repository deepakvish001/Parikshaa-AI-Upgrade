Ek kisan ke paas khet ki nami ka map hai, zameen ke har chaukor hisse ka ek number. Ek network map ko smooth karta hai: ek window us par chalti hai aur jo dikhta hai uska **average** deti hai.

Map `x` ka shape `(C, H, W)` hai: channels, rows, columns. Window mein `kh` rows aur `kw` columns hain, aur wo `sh` rows neeche aur `sw` columns daayein chalti hai. Usse pehle map ke upar aur neeche `ph` khaali rows, aur baayein aur daayein `pw` khaali columns lagte hain. Result ka shape `(C, Ho, Wo)` hai, jahan

$$Ho = \lfloor (H + 2ph - kh) / sh \rfloor + 1, \qquad Wo = \lfloor (W + 2pw - kw) / sw \rfloor + 1$$

Khaali border mein zameen nahi hai, isliye wo average ko neeche na kheeche: sum ko window ke **asli** hisson ki ginti se divide karo, `kh · kw` se nahi. Har window mein kam se kam ek asli hissa hota hai.

Aage ki layers `g` wapas bhejti hain, jiska shape result jaisa hai: $g = \partial L / \partial out$, yaani har average ke saath loss $L$ kitni tezi se badalta hai.

**`share_blame(x, g, k, s, p)` likho.** `k`, `s` aur `p` ye jode hain: `(kh, kw)`, `(sh, sw)` aur `(ph, pw)`. `out`, yaani averages, aur `dx` $= \partial L / \partial x$ return karo, jiska shape `x` jaisa hai, border ke bina. Jo hissa kisi window mein nahi hai use 0 milta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
