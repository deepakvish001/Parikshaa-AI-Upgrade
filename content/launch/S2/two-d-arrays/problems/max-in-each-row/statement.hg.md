Shanivaar raat Krishna Hostel ke ladke phone par ek quiz game khelte hain. `n` players hain aur `m` rounds. Har round me player ko sahi jawabon ke points milte hain aur galat jawabon par points **kat'te** hain, isliye round ka score **zero ya negative** bhi ho sakta hai. Scores ek grid banate hain: row `r` ek player hai, column `c` ek round.

Warden, Mr. Iyer, results notice board par likhte hain. Unhe do cheezein chahiye:

1. **Har player** ke liye, uska sabse accha round score aur wo kis round me aaya. Agar sabse accha score ek se zyada rounds me aaye, to un rounds me se **pehla** do.
2. **Poori raat** ke liye, sabse acche score ka player aur round. Agar sabse accha score ek se zyada baar aaye, to wo do jo grid ko row-dar-row padhne par **pehle** aata hai, upar ki row se neeche ki row tak aur row ke andar left se right. Yaani chhota player number jeetta hai, aur ek hi player ke liye chhota round number.

Output me players aur rounds 1 se gine jaate hain.

Do functions likho:

- `firstMaxIndex(row)` ek row ki pehli sabse badi value ka column lautata hai, 0 se ginkar;
- `overallBest(g, cols)` grid aur `cols` leta hai, jahan `cols[r]` row `r` ke liye `firstMaxIndex` ka jawab hai, aur poore grid ke sabse acche cell ki row aur column lautata hai, dono 0 se ginkar.

Inke aas-paas ka program input padhta hai, har row ke liye `firstMaxIndex` bulata hai, `overallBest` ek baar bulata hai, har row aur column number me 1 jodta hai, aur result print karta hai.

**Har player ke liye sabse accha score aur uska round print karo; phir raat ke sabse acche score ka player aur round print karo.**
