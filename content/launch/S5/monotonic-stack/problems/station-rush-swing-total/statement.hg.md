Iyer sir Itarsi junction ke station master hain. `n` dinon tak unhone likha ki har din foot bridge se kitne passengers guzre: `a[1], a[2], ..., a[n]`.

Ek planning report ke liye wo lagaatar dinon ke har **hisse** `a[l..r]` (jahan `l ≤ r`) ko dekhte hain. Ek hisse ka **swing** uske sabse bheed wale din me se sabse shaant din ghata kar hai: `max(a[l..r]) - min(a[l..r])`. Ek din ke hisse ka swing `0` hai.

**Saare hisson ke swings ka jod `10^9 + 7` ke modulo me print karo.**

Jaise, din `3 1 2 4` me 10 hisse hain. Unke swings akele dinon ke liye `0 0 0 0`, jodiyon ke liye `2 1 2`, teen-teen dinon ke liye `2 3` aur chaaron dinon ke liye `3` hain: jod `13` hai.

Jod bada ho sakta hai, isliye `10^9 + 7` se uska remainder print karo. Remainder kabhi negative nahi hota.

Ek function `totalSwing(a)` likho (Python aur C me: `total_swing`). Hisson ko ek-ek karke mat dekho: `10^5` dinon ke liye lagbhag `5 · 10^9` hisse hain. Iski jagah har din ke liye gino ki **wo kitne hisson ka maximum hai** aur **kitne hisson ka minimum hai**, indices ke stack se.
