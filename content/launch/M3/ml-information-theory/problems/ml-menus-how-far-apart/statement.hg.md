Ek food delivery app restaurants ko isse compare karti hai ki log wahan kya order karte hain. $n$ restaurants aur $k$ dishes ke liye uske paas orders ki table hai: har restaurant ki ek **row**, har dish ka ek **column**. Kai jagah koi dish bikti hi nahi, isliye table mein bahut zeros hain.

Har row ko uske apne jod se divide karke shares banao. Do restaurants ke shares $p$ aur $q$ hon, to ek **beech wala menu** $m$ socho jo dono ka aadha-aadha hai:

$$m_i = \frac{p_i + q_i}{2}$$

Unka distance batata hai ki dono us beech wale menu se kitne bits door hain:

$$d(p, q) = \sqrt{\frac{1}{2} \sum_{i=1}^{k} p_i \cdot \log_2 \frac{p_i}{m_i} + \frac{1}{2} \sum_{i=1}^{k} q_i \cdot \log_2 \frac{q_i}{m_i}}$$

Jis term ka $p_i$ (ya $q_i$) 0 hai, wo 0 gina jaata hai. Isliye barabar shares par $d$ 0 hai, aur jin restaurants ki koi dish common nahi, unke liye 1.

**`menu_distances(orders)` likho.** `orders` `(n, k)` shape ka integer array hai. `(n, n)` shape ka float array return karo jiski entry `[a, b]` rows `a` aur `b` ka distance ho. Har entry asli number honi chahiye, `nan` kabhi nahi. Input ko mat badalna.

Ek table mein 300 restaurants aur 700 dishes ho sakti hain, yaani lagbhag 45,000 jode. Har jode ki dishes par plain Python ka loop uske liye bahut dheema hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
