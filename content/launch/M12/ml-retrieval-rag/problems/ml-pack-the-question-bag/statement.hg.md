Kitabon ke `n` pieces mein se chuno ki token budget ke andar language model ke prompt mein kaun se jaayenge aur kis order mein.

**`pack_bag(first, question, words, count, book, m, budget, tag, cap)` likho.** `question` ka shape `(a, d)` hai. `words` ka shape `(n, L, d)`: piece `i` ki pehli rows mein `count[i]` asli words (vectors) hain; baad ki rows bekaar bacha hua data hai. `first`, `count`, `book` ki length `n` hai.

1. **Short list.** Sabse bade quick score `first` wale `m` pieces rakho. Barabar score: chhota id aage.
2. **Doosri nazar.** Sawaal ke har word ke liye piece ke kisi **asli** word ke saath sabse bada dot product lo, aur sab jodo:

   $$\text{score}(p) = \sum_{w \in \text{question}} \max_{v \in p} \; w \cdot v$$

3. **Packing.** Short list ko naye score ke bade se chhote order mein chalo. Barabar score: short list mein aage wala pehle. Piece ki cost uske asli words ki ginti plus `tag` tokens hai. Use lo agar kul cost `budget` se zyada na ho aur uski kitab ke `cap` se kam pieces liye gaye hon. Warna chhod kar agla dekho.
4. **Prompt order.** Pehla liya piece sabse pehle, doosra sabse aakhir mein, teesra doosre number par, chautha aakhir se doosre par, aur aise hi beech ki taraf.

**Use hue tokens aur prompt order mein ids ki list return karo.** Inputs ko mat badalna.
