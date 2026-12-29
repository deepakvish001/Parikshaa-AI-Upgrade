Pictures ko padosi channels ke groups par normalise karo.

Batch ka shape `(N, C, H, W)` hai. Picture ke channels `C / G` size ke `G` groups mein katte hain: channels `0` se `C/G - 1` pehla, agle `C/G` doosra, aur aage.

**Ek picture** ke ek group ke saare numbers ka ek mean $\mu$ aur variance $\sigma^2$ hai; divisor $\frac{C}{G} \cdot H \cdot W$ hai. Pictures kabhi nahi milti. Channel $c$ ke number $x$ ke liye, uske group ke $\mu$ aur $\sigma^2$ se:

$$y = \text{gain}_c \cdot \frac{x - \mu}{\sqrt{\sigma^2 + \epsilon}} + \text{shift}_c$$

$\epsilon$ (`eps`) root ke andar judta hai. Gain aur shift **channel** ke hain, group ke nahi.

`G = 1` par poori picture ka ek mean hai; `G = C` par har channel akele normalise hota hai.

**`level_groups(x, G, gain, shift, eps)` likho.** `x` `(N, C, H, W)` shape ka float array hai, `G`, `C` ko divide karta hai, `gain` aur `shift` ka shape `(C,)`. `x` ke shape ka naya array return karo. Inputs ko mat badalna.

Program ise `G` ki kai values ke saath call karta hai. Bade tests mein millions numbers hain: single numbers par Python loop bahut slow hai.
