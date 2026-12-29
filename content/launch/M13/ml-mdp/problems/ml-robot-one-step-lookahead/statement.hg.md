Transition chances, rewards aur state values ki table se har state aur action ka $Q$ nikaalo.

**`look_ahead(P, R, V, home, gamma)` likho.** `P` aur `R` ka shape `(S, A, S)`, `V` ka `(S,)`, `home` 0 aur 1 ka array hai, home spot ke liye 1 (wahan din khatam). Spot $s$ se lane $a$ par robot chance $P_{s,a,s'}$ se $s'$ par pahunchta hai aur $R_{s,a,s'}$ kamaata hai. $\gamma$ discount hai.

$$Q_{s,a} = \sum_{s'} P_{s,a,s'} \left( R_{s,a,s'} + \gamma\, V_{s'} \right)$$

**`Q` return karo, shape `(S, A)`.** Do rules:

- home spot ki keemat 0 maani jaati hai, `V` kuch bhi kahe;
- home spot wali row mein `Q` ki har entry 0 hai, `P` aur `R` kuch bhi kahein.

Inputs ko mat badalna.
