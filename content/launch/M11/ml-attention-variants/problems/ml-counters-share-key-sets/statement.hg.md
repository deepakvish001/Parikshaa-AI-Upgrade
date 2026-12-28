Hostel ki canteen mein har counter apna sawaal poochta hai, par paas paas ke counter jawab ek hi register mein dekhte hain. Attention bhi aise chal sakta hai: `H` **query heads** hain, par keys aur values ke sirf `G` sets, aur `G` se `H` poora divide hota hai.

`X` mein `n` tokens mein se har ek ki `d` numbers wali ek row hai. Ek head mein $s$ numbers hon to:

$$Q = X W_Q, \quad K = X W_K, \quad V = X W_V$$

`Q` mein $H \cdot s$ columns hain: pehle $s$ query head 0 ke, agle $s$ head 1 ke, aur aise hi aage. `K` aur `V` mein $G \cdot s$ columns hain, jo isi tarah `G` sets mein kate hain.

Query heads **kram se** baante jaate hain: pehle $H / G$ heads set 0 lete hain, agle $H / G$ heads set 1, aur aise hi aage. Head $h$ ka set $g$ ho, to token $i$ sirf khud ko aur apne se pehle ke tokens ko dekhta hai:

$$a_{ij} = \text{softmax}_{j \le i}\left(\frac{Q_i^{(h)} \cdot K_j^{(g)}}{\sqrt{s}}\right), \qquad O_i^{(h)} = \sum_{j \le i} a_{ij} V_j^{(g)}$$

**`shared_attention(X, WQ, WK, WV, H, G)` likho.** `(n, H * s)` shape ka array return karo: head 0 ke output, phir head 1 ke, aur aise hi, saath saath. Uske baad koi aur projection nahi hai. Scores kuch hazaar tak ja sakte hain, isliye `exp` ka dhyaan rakho. Inputs ko mat badalna.
