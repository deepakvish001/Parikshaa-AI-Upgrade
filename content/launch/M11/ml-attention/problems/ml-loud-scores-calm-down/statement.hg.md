Attention mein har sunne wale ki ek **query** aur har bolne wale ki ek **key** hoti hai, dono `d` numbers ki list. Unka dot product score hai, aur softmax ek sunne wale ke scores ko aise weights mein badalta hai jinka jod 1 hai.

Ek dikkat hai. Dot product `d` guna-phal jodta hai. List jitni lambi, scores utne bade, aur phir softmax lagbhag sab kuch ek hi bolne wale ko de deta hai. Iska aam ilaaj hai har score ko key ke size `d` ke root se divide karna:

$$\text{plain}_{ij} = \sum_{k=1}^{d} Q_{ik} \cdot K_{jk} \qquad \text{calm}_{ij} = \frac{\text{plain}_{ij}}{\sqrt{d}}$$

Tum naapoge ki isse kya hota hai. Weights ki ek row kitni teekhi hai, ye do numbers batate hain:

- row ka **sabse bada weight**;
- **entropy** bits mein, jo batati hai ki dhyaan kitna phaila hua hai. Ek bolne wale ko sab kuch mile to ye 0 hai, aur saare `n` ko barabar mile to $\log_2 n$.

$$H = -\sum_{j=1}^{n} w_j \cdot \log_2 w_j$$

Jo weight 0 hai wo entropy mein 0 jodta hai.

**`calm_report(Q, K)` likho.** `Q` ka shape `(m, d)` hai, har row ek sunne wala, aur `K` ka `(n, d)`, har row ek bolne wala, dono float64. Shape `(m, 4)` ka array return karo. Row `i` mein sunne wale `i` ke liye ye ho: plain scores se sabse bada weight, plain scores se entropy, calm scores se sabse bada weight, calm scores se entropy. Scores 1000 ke paar ja sakte hain, aur weights itne chhote ho sakte hain ki float 0 ho jaaye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
