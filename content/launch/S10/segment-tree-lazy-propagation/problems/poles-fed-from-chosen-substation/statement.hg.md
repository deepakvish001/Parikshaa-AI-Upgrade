Ek seedhi sadak par `n` bijli ke pole khade hain. Pole `i` metre `pos[i]` par hai aur `w[i]` gharon ko bijli deta hai. Har pole apni bijli ek **source pole** se leta hai. Jo pole, pole `p` se bijli leta hai, use `w[i] · |pos[i] - pos[p]|` metre house wire chahiye. Shuru me har pole, pole `1` se bijli leta hai.

Engineer `q` entries likhta hai:

- `1 l r p`: `l` se `r` tak ka har pole ab pole `p` se bijli lega. Pole `p`, `l..r` ke andar bhi ho sakta hai aur bahar bhi.
- `2 l r`: pole `l` se `r` tak ko kul kitne metre house wire chahiye, wo batao.

**Type 2 ki har entry ka jawab do.**

Function `wireCost(n, pos, w, ops)` likho (Python aur C me: `wire_cost`) jo jawab isi kram me lautaye.
