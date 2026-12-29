**Starter ka attention program theek karo.** Jab scores bahut bade hon, ya listener ke sunne ke liye koi na bache, to uski table `nan` (not a number) se bhar jaati hai.

`scores` `(n, m)` shape ka float array hai: row `i` me listener `i` ke `m` speakers ke scores. `keep` usi shape ka bool array hai: `True` yaani listener is speaker ko sun sakta hai. Har row ke liye, sums sirf kept jagahon par:

$$W_{ij} = \frac{\exp(s_{ij})}{\sum_{r\ \text{kept}} \exp(s_{ir})} \qquad L_i = \log \sum_{r\ \text{kept}} \exp(s_{ir})$$

`log` natural logarithm hai. Function ko ye jhelna hai:

- **Kept** score `-1e300` aur `1e300` ke beech finite number hai. Inke liye sahi weights aur sahi $L_{i}$ hamesha aam finite numbers hote hain.
- **Hidden** score kuch bhi ho sakta hai, `nan`, `inf` ya `-inf` bhi. Wo koi answer nahi badalna chahiye, aur uska weight exact 0 hai.
- Jis row me koi kept jagah nahi, wo **silent** hai: uske saare weights 0 aur $L_i$ `-inf` hai, khaali sum ka log.

**`safe_weights(scores, keep)` likho.** `(n, m)` shape ka `W` aur `(n,)` shape ka `L` return karo, dono float arrays. Float ke liye bahut chhota weight 0 ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
