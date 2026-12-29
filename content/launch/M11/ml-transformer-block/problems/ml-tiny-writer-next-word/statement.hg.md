**Numbers ki ek flat list** se chhota GPT load karo, text par chalao, aur batao kaunse words aage aayenge.

Model me `V` words hain, wo ek baar me zyada se zyada `C` words padhta hai, har word ke `d` numbers hain, aur `heads` attention heads wale `L` blocks hain. `flat` me ye hisse isi order me hain, har ek row dar row:

- `(V, d)` shape ka `E`, word table, aur `(C, d)` shape ka `P`, place table;
- har block ke liye: `g1 (d)`, `b1 (d)`, `Wa (d, 3d)`, `ba (3d)`, `Wo (d, d)`, `bo (d)`, `g2 (d)`, `b2 (d)`, `F1 (d, 4d)`, `c1 (4d)`, `F2 (4d, d)`, `c2 (d)`;
- aakhri norm ke `g (d)` aur `b (d)`.

`n` word numbers wale text ke liye:

1. Text me `C` se zyada words hon to sirf **aakhri** `C` rakho. Phir $x_i = E_{\text{ids}_i} + P_i$, jahan jagah 0 rakha hua pehla word hai.
2. Har block $x \leftarrow x + \text{attn}(\text{norm}(x; g_1, b_1))$ aur phir $x \leftarrow x + \text{gelu}(\text{norm}(x; g_2, b_2)\, F_1 + c_1)\, F_2 + c_2$ karta hai.
3. Aakhri jagah ke **logits** $\text{norm}(x_{\text{last}}; g, b)\, E^\top$ hain. Word table dobara use hoti hai.

$\text{norm}(x; g, b) = g \odot (x - \text{mean}) / \sqrt{\text{var} + 10^{-5}} + b$ har row par, variance `d` se bhaag. **attn(z)** $z W_a + b_a$ nikaalta hai; uske pehle `d` columns queries, agle `d` keys, aakhri `d` values hain. Har ek $w = d / \text{heads}$ columns ke `heads` tukdon me kat ta hai. Har head $\text{softmax}(Q K^\top / \sqrt{w})\, V$ deta hai, aur word `i` sirf words `0..i` dekhta hai. Tukde jodkar $W_o$ se guna hote hain aur $b_o$ judta hai. `norm` aur `gelu` starter me ready hain:

$$\text{gelu}(a) = \frac{a}{2} \left(1 + \tanh\left(\sqrt{2 / \pi}\, (a + 0.044715\, a^3)\right)\right)$$

**`next_words(flat, sizes, ids, k)` likho.** `flat` 1-D float array hai, `sizes` tuple `(V, C, d, heads, L)`, `ids` 1-D whole-number array. Teen cheezein return karo: aakhri jagah ke logits, shape `(V,)`; `k` sabse mumkin agle words, best pehle; aur unki chances, **saare** `V` words par softmax se. Barabar logits: chhota word number pehle. Inputs ko mat badalna: wahi `flat` kai texts ke liye use hota hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
