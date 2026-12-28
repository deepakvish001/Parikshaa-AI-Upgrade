Ek network purani haveli ki deewar ki painting ki photos theek karta hai. Wo pehle photo ko chhota karta hai, yaad rakhta hai ki har rakhi hui value **kahan** khadi thi, aur baad mein values ko ek khaali canvas par wapas rakhta hai. Photo `x` ka shape `(C, H, W)` hai: channels, rows, columns. Har channel akela chalta hai, teen steps mein.

1. **Chhota karo.** `k` by `k` pixels ki window upar baayein kone se shuru hoti hai aur ek baar mein `s` pixels chalti hai, photo se bahar kabhi nahi jaati. Wo apni sabse badi value rakhti hai aur us pixel ki row aur column yaad rakhti hai. Kai value barabar badi hon to row order mein pehli leti hai (sabse chhoti row, phir sabse chhota column). Isse `(C, Ho, Wo)` shape ka `out` banta hai, jahan $Ho = \lfloor (H - k) / s \rfloor + 1$ aur $Wo = \lfloor (W - k) / s \rfloor + 1$.
2. **Weight lagao.** Har rakhi hui value apne weight se guna hoti hai: $y = out \odot w$, jagah by jagah.
3. **Wapas rakho.** Canvas `u` ka shape `(C, H2, W2)` hai aur usme sab 0 hai. Windows row order mein li jaati hain, aur har window apna `y` wala number canvas par usi row aur column mein likhti hai jo use yaad hai. Baad wali window pehle wali ke **upar likh deti hai**, chahe 0 hi likhe. Canvas mein wo row ya column na ho to number chhod diya jaata hai.

Aage ki layers `u` ke shape ka `gu` wapas bhejti hain: $gu = \partial L / \partial u$, yaani har canvas pixel ke saath loss $L$ kitni tezi se badalta hai.

**`peaks_round_trip(x, w, gu, k, s)` likho.** `u`, `dx` $= \partial L / \partial x$ aur `dw` $= \partial L / \partial w$ return karo. Yaad rakhi jagahen fixed maani jaati hain. `H2` aur `W2` `gu` ke shape mein milte hain. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
