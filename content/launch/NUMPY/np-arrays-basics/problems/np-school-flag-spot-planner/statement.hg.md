**`flag_spots(start, end, k, loop)` likho.** `start` aur `end` ke beech barabar doori par lage `k` flags ki positions ka `float64` array, `start` se aage, return karo.

- `loop` `0` ho to raasta seedha hai: ek flag `start` par, ek `end` par, aur baaki raaste ko barabar gaps me baant-te hain.
- `loop` `1` ho to raasta ek ring hai jo `start` se nikal kar `end` mark par wahi aa jaata hai. Ek flag `start` par, aur **`end` par koi flag nahi**, kyunki wo same jagah hai. Ring ke `k` gaps sab barabar hain.

Function ke aas paas ka program positions print karta hai.
