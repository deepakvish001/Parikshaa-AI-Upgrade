`n` rectangles wale square kaatne ke game me jeetne wali pehli moves gino.

- Plot `i` `a[i]` × `b[i]` metre hai. Do players baari baari chalte hain.
- Ek turn me aisa plot chuno jiske dono sides 0 se bade hon. `s` uski chhoti side hai. Player lambi side ke saath `s` side wale `c` squares ek line me kaatta hai, `1 ≤ c ≤ k`, jab tak fit hon. Lambi side `c·s` ghat jaati hai.
- Square plot me `c = 1` aur kuch nahi bachta.
- Jo kaat na sake wo haarta hai. Dono sabse achha khelte hain.

**Pehli move pair (plot, `c`) hai. Winning pehli moves gino, aur sabse chhote plot number wali batao.** Har plot me zyada se zyada ek winning `c` hota hai.

Function `winningCuts(n, k, a, b)` likho (Python aur C me: `winning_cuts`).
