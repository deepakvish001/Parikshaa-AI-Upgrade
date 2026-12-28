School fair mein ek chhota robot samose ki tray ek jagah se doosri jagah le jaata hai. Uski duniya ke paanch hisse hain:

- **states**: jagahein, 0 se numbered;
- **actions**: har jagah par wo wahi `A` raste mein se ek chun sakta hai;
- **chances**: jagah $s$ se rasta $a$ lekar wo jagah $s'$ par $P_{s,a,s'}$ chance se pahunchta hai, kyunki bheed use dhakka de sakti hai;
- **rewards**: us trip ke $R_{s,a,s'}$ points milte hain, aur takkar par points katte hain;
- **discount** $\gamma$: is trip ke baad ka ek point abhi sirf $\gamma$ point ke barabar hai.

Kuch jagahein **home** hain: wahan din khatam, aur aage kuch nahi milta. Table `V` batati hai ki har jagah se aage kitne points milne ka andaza hai. Ek choice ki keemat hai average, un sab jagahon par jahan wo pahunch sakta hai, trip ke points plus us jagah ki discounted keemat ka:

$$Q_{s,a} = \sum_{s'} P_{s,a,s'} \left( R_{s,a,s'} + \gamma\, V_{s'} \right)$$

**`look_ahead(P, R, V, home, gamma)` likho.** `P` aur `R` ki shape `(S, A, S)` hai, `V` ki `(S,)`, aur `home` 0 aur 1 ka array hai jismein home jagah par 1 hai. `Q` return karo jiski shape `(S, A)` ho. Home ke do niyam:

- home jagah ki keemat 0 maani jaati hai, chahe `V` kuch bhi kahe;
- home jagah ki row mein `Q` ki har entry 0 hai, chahe `P` aur `R` kuch bhi kahein.

Inputs ko mat badalna. Function ke aas paas ka program cases padhta hai aur result print karta hai.
