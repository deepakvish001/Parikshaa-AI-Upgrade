Network ke andar pictures ke batch ki shape `(N, C, H, W)` hoti hai: `N` pictures, har ek mein `C` channels, har channel mein `H` guna `W` numbers. Ek picture ke channels padosiyon ke `G` groups mein kaate jaate hain, sab ka size `C / G`: channels `0` se `C/G - 1` pehla group hain, agle `C/G` channels doosra, aur aise hi aage.

**Ek picture ke** ek group ke saare numbers ek hi mean $\mu$ aur ek hi variance $\sigma^2$ baantte hain. Divisor group ke numbers ki ginti hai, $\frac{C}{G} \cdot H \cdot W$. Pictures aapas mein kabhi nahi milti. Channel $c$ ke number $x$ ke liye, uske apne group ke $\mu$ aur $\sigma^2$ ke saath:

$$y = \text{gain}_c \cdot \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_c$$

Chhota number $\epsilon$ (`eps`) root ke andar judta hai. Gain aur shift **channel** ke hain, group ke nahi.

Dono sire dilchasp hain. `G = 1` par poori picture ka ek mean hota hai, isliye tez channel dheeme channel se tez hi rehta hai. `G = C` par har channel akela level hota hai, aur wo farq mit jaata hai.

**`level_groups(x, G, gain, shift, eps)` likho.** `x` float array hai, shape `(N, C, H, W)`, `G` se `C` poora divide hota hai, `gain` aur `shift` ki shape `(C,)` hai. `x` jaisi shape ka naya array return karo. Inputs ko mat badalna.

Function ke aas paas ka program use inhi pictures par `G` ki kai values ke saath bulata hai. Bade tests mein lakhon numbers hain: ek ek number par Python loop bahut dheema hai.
