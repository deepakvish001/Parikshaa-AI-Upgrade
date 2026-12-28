Ek chhota attention program hafton tak theek chala. Phir ek teacher bahut zor se bole, ek listener ke paas sunne ko koi nahi bacha, aur table `nan` (not a number) se bhar gayi. **Starter mein wahi program hai. Use theek karo.**

`scores` shape `(n, m)` ka float array hai: row `i` mein listener `i` ke `m` speakers ke liye scores hain. `keep` usi shape ka bool array hai: `True` ka matlab hai ki listener is speaker ko sun sakta hai. Har row ke liye, sums sirf rakhi hui (kept) jagahon par:

$$W_{ij} = \frac{\exp(s_{ij})}{\sum_{r\ \text{kept}} \exp(s_{ir})} \qquad L_i = \log \sum_{r\ \text{kept}} \exp(s_{ir})$$

`log` natural logarithm hai. Function ko ye sab jhelna hai:

- **Kept** score `-1e300` aur `1e300` ke beech ka finite number hai. Sahi weights aur sahi $L_i$ hamesha aam finite numbers hote hain, tab bhi jab $\exp(s_{ij})$ nahi hota.
- **Chhupa** score kuch bhi ho sakta hai, `nan`, `inf` ya `-inf` bhi. Usse koi jawab nahi badalna chahiye, aur uska weight theek 0 hai.
- Jis row mein ek bhi kept jagah nahi, wo **silent** hai: uske saare weights 0 hain aur $L_i$ `-inf` hai, yaani khaali sum ka log.

**`safe_weights(scores, keep)` likho.** Shape `(n, m)` ka `W` aur shape `(n,)` ka `L` return karo, dono float arrays. Jo weight float ke liye bahut chhota ho, wo 0 ho sakta hai. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
