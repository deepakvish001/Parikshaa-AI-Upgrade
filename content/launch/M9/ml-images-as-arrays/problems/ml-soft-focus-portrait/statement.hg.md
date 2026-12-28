Shaadi ka photographer portrait ko naram karta hai: photo ki ek copy blur karo, phir us copy ko saaf photo ke saath milao.

`img` ek grey photo hai, `(H, W)` shape ka float array. Blur har pixel ko uske aas paas ke pixels ka weighted mean deta hai. Jo padosi `u` rows aur `v` columns door hai uska weight $g_u \cdot g_v$ hai, jahan `u` aur `v`, `-r` se `r` tak chalte hain aur

$$r = ⌈3\sigma⌉, \quad g_k = \frac{e^{-k^2 / (2\sigma^2)}}{\sum_{j=-r}^{r} e^{-j^2 / (2\sigma^2)}}$$

Pahunch $r$, $3\sigma$ ko upar ke whole number tak round karke milti hai. Yaani $\sigma$ (`sigma`) tay karta hai ki blur kitna chauda hai, aur weights `g` ka sum theek 1 hai.

**Photo ke bahar** pixels border pixel mein mirror hote hain, aur khud border pixel **dobara nahi** aata. Row `a b c` aage aise chalti hai: `... c b | a b c | b a b c ...`. Jab `r` photo se bada ho to mirror isi tarah aage peeche chalta rehta hai. Jis axis par ek hi pixel ho, wahan wahi pixel dohraya jaata hai.

Naram photo dono ko 0 se 1 tak ki strength $s$ ke saath milati hai:

$$\text{out} = (1 - s) \cdot \text{img} + s \cdot \text{blur}$$

**`soft_focus(img, sigma, s)` likho.** `(H, W)` shape ka array return karo. Round mat karo, aur `img` ko mat badalna.
