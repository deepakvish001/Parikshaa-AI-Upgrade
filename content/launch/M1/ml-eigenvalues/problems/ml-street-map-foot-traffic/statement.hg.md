Ek purane sheher ke map par `n` nukkad (corners) aur `m` one-way sadkein hain. `walkers` log din bhar us par chalte hain. Har minute har insaan do mein se ek kaam karta hai:

- probability `stay` ke saath wo **paidal chalta** hai: apne corner se nikalne wali kisi ek sadak par jaata hai, aur width `w` wali sadak, width 1 wali se `w` guna zyada likely hai
- warna wo **bus leta** hai, jo use probability $b_i$ se corner `i` par utaarti hai, jahan $b_i$ hai `bus[i]` divided by `bus` ka sum

Agar uske corner se koi sadak nahi nikalti, to wo hamesha bus leta hai.

Lambe din ke baad har corner ki expected bheed ek minute se agle minute mein nahi badalti. $c_i$ corner $i$ ki bheed hai aur $p_{ji}$ ye probability ki corner $j$ se paidal chalne wala $i$ par jaaye. Ye tiki hui bheed is equation ko maanti hai

$$c_i = \text{stay} \cdot \sum_{j} p_{ji} \, c_j + \text{onbus} \cdot b_i$$

Yahan $p_{ji}$ har us corner $j$ ke liye 0 hai jisse koi sadak nahi nikalti, aur $\text{onbus}$ ek minute mein bus lene walon ki ginti hai. Saari bheed ka sum `walkers` hai.

**`crowd_at_corners(n, start, end, width, bus, stay, walkers)` likho.** Sadak `s` corner `start[s]` se corner `end[s]` tak jaati hai aur uski width `width[s]` hai; ye length `m` ke integer arrays hain. `bus` length `n` ka float array hai. `n` bheed ki values float array mein return karo.

Do sadkein unhi do corners ko jod sakti hain, aur koi sadak usi corner par laut sakti hai jahan se nikli. Dono baaki sadkon ki tarah hi gini jaati hain. `m` 0 bhi ho sakta hai. `n = 10000` par `n` by `n` numbers ki table 800 MB leti hai.
