Sports day par school `k` flags barabar doori par lagata hai, metre marks `start` aur `end` ke beech.

- Agar `loop` `0` hai to raasta seedha hai: ek flag `start` par, ek `end` par, aur baaki raaste ko barabar gaps mein baant-te hain.
- Agar `loop` `1` hai to raasta ek ring hai jo `start` se nikal kar `end` mark par wahi aa jaata hai. Ek flag `start` par lagta hai, aur **`end` par koi flag nahi**, kyunki wo same jagah hai. Ring ke `k` gaps sab barabar hain.

**`flag_spots(start, end, k, loop)` likho.** `start` se aage ke `k` positions ka `float64` array return karo.

Function ke aas paas ka program positions print karta hai.
