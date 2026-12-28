Ek radio operator sirf do signal bhej sakti hai, dot aur dash, aur letters ke beech **koi pause nahi** chhod sakti. Isliye har letter ka apna dots aur dashes ka word chahiye, aur koi word kisi doosre word ki shuruaat nahi ho sakta. Tab sunne wale ko hamesha pata hota hai ki letter kahan khatam hua. Har word mein kam se kam ek signal hota hai, chahe letter ek hi ho.

Purane messages se pata hai ki har letter kitni baar aata hai: letter $i$ $c_i$ baar bheja gaya, kul $N$ letters, isliye uska share $p_i = c_i / N$ hai. Agar uske word mein $l_i$ signals hain, to average hai

$$\text{average} = \sum_i p_i \cdot l_i$$

**`shortest_words(counts)` likho.** `counts` 1-D integer array hai. Chaar cheezein return karo:

- `lengths`: har letter ke word ki lambai, input ke kram mein, aise words ke liye jinka **average sabse chhota** ho sakta hai. Agar kai jawab wahi average dete hain, to koi bhi ek return karo.
- `average`: wahi sabse chhota average.
- `floor`: $\sum_i p_i \cdot \log_2 \frac{1}{p_i}$, jise koi bhi words hara nahi sakte.
- `rounded`: average, agar letter $i$ ko seedha $\log_2 \frac{1}{p_i}$ signals mile, **upar** ke poore number tak round karke, par kam se kam 1.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
