Ek chhote GPT ke saare hisse tumhari desk par hain. Kisi ne uske weights **numbers ki ek seedhi list** bana kar save kiye hain. Unhe kholo, model ko ek text par chalao, aur batao ki aage kaunse shabd aate hain.

Model mein `V` shabd hain, ek baar mein zyada se zyada `C` shabd padhta hai, har shabd ke liye `d` numbers rakhta hai, aur usme `heads` attention heads wale `L` blocks hain. List `flat` mein ye hisse isi kram mein hain, har ek row dar row:

- `E`, shape `(V, d)`, shabdon ki table, aur `P`, shape `(C, d)`, jagahon ki table;
- har block ke liye: `g1 (d)`, `b1 (d)`, `Wa (d, 3d)`, `ba (3d)`, `Wo (d, d)`, `bo (d)`, `g2 (d)`, `b2 (d)`, `F1 (d, 4d)`, `c1 (4d)`, `F2 (4d, d)`, `c2 (d)`;
- aakhri norm ke `g (d)` aur `b (d)`.

`n` word numbers ke text par model aise chalta hai:

1. Text mein `C` se zyada shabd hon to sirf **aakhri** `C` rakho. Phir $x_i = E_{\text{ids}_i} + P_i$, jahan jagah 0 rakhe gaye shabdon mein pehla hai.
2. Har block pehle $x \leftarrow x + \text{attn}(\text{norm}(x; g_1, b_1))$ karta hai, phir $x \leftarrow x + \text{gelu}(\text{norm}(x; g_2, b_2)\, F_1 + c_1)\, F_2 + c_2$.
3. Aakhri jagah ke scores, jinhe **logits** kehte hain, $\text{norm}(x_{\text{last}}; g, b)\, E^\top$ hain. Shabdon ki table hi dobara kaam aati hai; koi alag output matrix nahi hai.

$\text{norm}(x; g, b) = g \odot (x - \text{mean}) / \sqrt{\text{var} + 10^{-5}} + b$ har row par, variance `d` se divide hota hai. **attn(z)** pehle $z W_a + b_a$ nikaalta hai; uske pehle `d` columns queries hain, agle `d` keys, aakhri `d` values. Har ek ko kram se $k = d / \text{heads}$ columns ke `heads` tukdon mein kaato. Har head $\text{softmax}(Q K^\top / \sqrt{k})\, V$ deta hai, aur shabd `i` sirf shabd `0..i` dekhta hai. Tukde phir jodo, $W_o$ se guna karo, aur $b_o$ jodo. `norm` aur `gelu` starter mein taiyaar hain:

$$\text{gelu}(a) = \frac{a}{2} \left(1 + \tanh\left(\sqrt{2 / \pi}\, (a + 0.044715\, a^3)\right)\right)$$

**`next_words(flat, sizes, ids, k)` likho.** `flat` 1-D float array hai, `sizes` tuple `(V, C, d, heads, L)`, `ids` 1-D whole-number array. Teen cheezein return karo: aakhri jagah ke logits, shape `(V,)`; `k` sabse sambhav agle shabd, sabse achha pehle; aur unke chances, **saare** `V` shabdon par softmax se. Do logits barabar hon to chhota word number pehle aata hai. Inputs ko mat badalna: wahi `flat` kai texts ke liye kaam aata hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
