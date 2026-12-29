Source pole ke range changes ke saath, range ko lagne wali total house wire batao.

`n` poles sadak par hain. Pole `i` metre `pos[i]` par hai aur `w[i]` gharon ko supply deta hai. Har pole ek **source pole** se power leta hai. Pole `p` se feed hone wale pole ko `w[i] · |pos[i] - pos[p]|` metre wire chahiye. Shuru me har pole pole `1` se.

`q` entries hain:

- `1 l r p`: `l` se `r` ka har pole ab pole `p` se power leta hai, jo `l..r` ke andar ya bahar ho sakta hai.
- `2 l r`: poles `l` se `r` ko lagne wali total wire nikaalo.

**Type 2 ki har entry ka jawab do.**

Function `wireCost(n, pos, w, ops)` likho (Python aur C me: `wire_cost`) jo jawab kram se lautaye.
