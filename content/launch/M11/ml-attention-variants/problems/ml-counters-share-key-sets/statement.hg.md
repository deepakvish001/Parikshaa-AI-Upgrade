Grouped-query attention nikaalo: **query heads** `H` hain par keys aur values ke sirf `G` sets, aur `H`, `G` se poora bhaag hota hai.

`X` me `n` tokens me se har ek ke `d` numbers ki ek row hai. Ek head me $s$ numbers hon to:

$$Q = X W_Q, \quad K = X W_K, \quad V = X W_V$$

`Q` me $H \cdot s$ columns hain: pehle $s$ query head 0 ke, agle $s$ head 1 ke, aur aage aise hi. `K` aur `V` me $G \cdot s$ columns hain, usi tarah `G` sets me kate.

Query heads **order me** baante jaate hain: pehle $H / G$ heads set 0 use karte hain, agle $H / G$ heads set 1, aur aage aise hi. Set $g$ wale head $h$ ke liye, token $i$ sirf khud ko aur apne se pehle walon ko dekhta hai:

$$a_{ij} = \text{softmax}_{j \le i}\left(\frac{Q_i^{(h)} \cdot K_j^{(g)}}{\sqrt{s}}\right), \qquad O_i^{(h)} = \sum_{j \le i} a_{ij} V_j^{(g)}$$

**`shared_attention(X, WQ, WK, WV, H, G)` likho.** **`(n, H * s)` shape ka array return karo:** head 0 ke outputs, phir head 1 ke, aur aage aise hi, saath saath. Uske baad koi aur projection nahi. Scores kuch hazaar tak ho sakte hain, isliye `exp` ka dhyan rakho. Inputs ko mat badalna.
