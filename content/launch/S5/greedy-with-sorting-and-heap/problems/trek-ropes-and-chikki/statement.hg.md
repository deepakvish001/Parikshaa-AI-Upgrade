Chadhaiyon par `k` ropes aur `E` energy se sabse door kaunse camp tak pahunch sakte ho, nikaalo.

`n` camps 0 se numbered hain, camp `i` `h[i]` metre unchai par. Camp 0 se shuru karke har baar agle camp par jaao. Neeche ya seedha jaana free hai. `d = h[i + 1] - h[i]` metre ki chadhai ko chahiye:

- **ek rope** (energy nahi; har rope ek baar, aur `k` hain), ya
- **`d` units energy**, kul `E` me se.

Har chadhai par alag chun sakte ho, pehle se tay karna zaroori nahi. Jis chadhai ka kharch na de sako, wo tumhe usse pehle wale camp par rok deti hai.

`t` treks hain. **Har ek ke liye sabse door pahunch sakne wale camp ka index print karo** (aakhri ho to `n - 1`).

`farthestCamp(h, k, E)` likho (Python aur C me: `farthest_camp`). Kul energy `10^14` tak ho sakti hai, 32 bits se zyada.
