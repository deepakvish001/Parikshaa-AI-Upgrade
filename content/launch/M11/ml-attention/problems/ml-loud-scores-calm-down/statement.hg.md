Scores ko key size `d` ke root se bhaag dene aur na dene par attention weights compare karo. Dot product `d` products jodta hai, to lambi lists bade scores deti hain, aur softmax lagbhag sab kuch ek speaker ko de deta hai.

Har listener ki **query** aur har speaker ki **key** hai, dono `d` numbers ki lists:

$$\text{plain}_{ij} = \sum_{k=1}^{d} Q_{ik} \cdot K_{jk} \qquad \text{calm}_{ij} = \frac{\text{plain}_{ij}}{\sqrt{d}}$$

Weights ki row (ek listener ke scores ka softmax) kitni tez hai, ye do numbers batate hain:

- row ka **sabse bada weight**;
- bits me **entropy**, jo batati hai ki attention kitni faili hai. Ek speaker ko sab mile to 0, aur saare `n` speakers ko barabar mile to $\log_2 n$.

$$H = -\sum_{j=1}^{n} w_j \cdot \log_2 w_j$$

Weight 0 entropy me 0 jodta hai.

**`calm_report(Q, K)` likho.** `Q` ki shape `(m, d)` hai, har row ek listener, aur `K` ki `(n, d)`, har row ek speaker, dono float64. **`(m, 4)` shape ka array return karo.** Row `i` me listener `i` ke liye: plain scores se sabse bada weight, plain scores se entropy, calm scores se sabse bada weight, calm scores se entropy. Scores 1000 paar kar sakte hain, aur weights itne chhote ho sakte hain ki float 0 ho. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
