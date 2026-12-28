Kharab photo $x$ ek saaf photo $c$ aur noise $e$ se banti hai, number by number. Photo ki taakat ka jo share $\bar\alpha$ bacha hai, usse $a = \sqrt{\bar\alpha}$ aur $b = \sqrt{1 - \bar\alpha}$ likho. Tab

$$x = a \cdot c + b \cdot e$$

`x` dekhne wale network ko teen mein se ek cheez batana sikhaya ja sakta hai: noise $e$, saaf photo $c$, ya dono ka mix jise velocity kehte hain

$$v = a \cdot e - b \cdot c$$

Jise `x`, share aur teeno mein se **ek** pata ho, wo baaki do nikaal sakta hai.

Dono siron par kuch kho jaata hai. Share 0 ho to `x` sirf noise hai, isliye `x` aur noise saaf photo ke baare mein kuch nahi batate. Share 1 ho to `x` khud saaf photo hai aur in dono se noise pata nahi chal sakta. Isliye ye rule maano:

- noise diya ho aur `share < 0.000001`: saaf photo ko poora `0` maano;
- saaf photo di ho aur `1 - share < 0.000001`: noise ko poora `0` maano;
- dono haalat mein velocity uske formula se inhi values ke saath nikaalo.

**`all_three(kind, given, x, share)` likho.** `given` aur `x` shape `(N, D)` ke float arrays hain: `D` numbers wali `N` photos. `share` shape `(N,)` ka float array hai. `kind` shape `(N,)` ka integer array hai jo batata hai ki `given` ki row kya hai: `0` noise, `1` saaf photo, `2` velocity. Shape `(N, D)` ke teen arrays return karo: noise, clean, velocity. Jo kind diya gaya tha wo waisa hi wapas aata hai. Inputs ko mat badalna, aur kabhi `nan` ya `inf` return mat karna.
