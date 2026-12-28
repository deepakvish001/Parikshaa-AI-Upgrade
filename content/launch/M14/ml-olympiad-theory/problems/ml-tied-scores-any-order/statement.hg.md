Ek chess club ka model young players ko mota score deta hai, aur coach list ko sabse achhe score se neeche padhta hai. `n` players mein se kuch asli talent hain, jinhe yahan **hits** kehte hain. Bahut players ka score same hai. Barabar scores ke beech ka order sirf kismat hai: tie group ke andar har order barabar likely hai, aur groups ek doosre se independent shuffle hote hain.

Ek poore order ke liye $h_i = 1$ maano jab place $i$ par hit ho, warna 0, aur $R$ hits ki ginti hai. Average precision percent mein ye hai

$$\text{AP} = \frac{100}{R} \sum_{i=1}^{n} h_i \cdot \frac{h_1 + h_2 + \dots + h_i}{i}$$

Isliye wahi model har baar list print hone par alag AP pata hai.

**`tied_precision(size, hits)` likho.** Dono 1-D int64 arrays hain, har tie group ki ek entry, sabse achha score pehle: group `g` mein `size[g]` players hain aur unmein se `hits[g]` hits hain. Saare orders par AP ka exact mean aur exact standard deviation return karo (mean se doori ke square ke mean ka root, saare orders par; `n - 1` nahi). Ek bhi hit na ho to `0, 0` return karo. Inputs ko mat badalna.

Random orders bana kar average lena itna exact nahi hai.
