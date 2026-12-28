Ek college library ke question helper ne ek tez search se kitaabon ke `n` pieces dhoondhe hain. Language model tak wo tokens ka sirf ek chhota bag le ja sakta hai. Bag chaar steps mein pack hota hai.

1. **Short list.** Sabse bade quick score `first` wale `m` pieces rakho. Score barabar ho to chhoti id aage hai.
2. **Doosri nazar.** Har word ek vector hai. Question ke har word ke liye piece ke kisi bhi **asli** word ke saath sabse bada dot product dhoondho. Question ke words par inka sum piece ka naya score hai:

   $$\text{score}(p) = \sum_{w \in \text{question}} \max_{v \in p} \; w \cdot v$$

3. **Packing.** Short list ko sabse bade naye score se neeche ki taraf dekho. Score barabar ho to jo piece short list mein aage tha, wo pehle. Ek piece ki cost uske asli words ki ginti plus kitaab ke naam ke `tag` tokens hai. Use lo agar kul cost `budget` se zyada na ho aur bag mein uski kitaab ke `cap` se kam pieces hon. Nahi to use chhodo aur agla dekho.
4. **Prompt mein kram.** Models prompt ke dono siron ko sabse achha padhte hain. Isliye pehla liya gaya piece sabse aage, doosra sabse peeche, teesra aage se doosra, chautha peeche se doosra, aur aise hi beech ki taraf.

**`pack_bag(first, question, words, count, book, m, budget, tag, cap)` likho.** `question` ka shape `(a, d)` hai. `words` ka shape `(n, L, d)` hai: piece `i` ke `count[i]` asli words uski pehli rows mein hain, aur unke baad ki rows doosre pieces ka bacha hua maal hain jiska koi matlab nahi. `first`, `count` aur `book` ki lambai `n` hai. Kul kharch hue tokens aur prompt ke kram mein ids ki list return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
