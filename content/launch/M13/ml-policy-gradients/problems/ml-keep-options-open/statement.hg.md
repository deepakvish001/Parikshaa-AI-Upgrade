`k` gotiyon wala ek Ludo program har goti ko score deta hai, aur softmax se bane chance par goti $j$ ko chalata hai. Agar jaldi hi ek goti ko saara chance mil jaaye, to program baaki ko aazmana chhod deta hai. Isliye use khula rehne ka chhota bonus milta hai, jo natural log wali entropy se naapa jaata hai:

$$H_i = -\sum_{j\ \text{legal}} \pi_{ij} \cdot \log \pi_{ij}$$

Har goti nahi chal sakti. Turn $i$ mein sirf `legal[i, j] = 1` wali gotiyan softmax mein aati hain. Illegal goti ka chance **theek 0** hai, uska score kuch bhi ho, aur wo $H_i$ mein kuch nahi jodti.

- Jis turn mein ek hi legal goti ho, uska $H_i = 0$ hai, aur wo gina jaata hai.
- Jis turn mein koi legal goti na ho, wo pass hota hai: wo mean mein **nahi** gina jaata.

**`openness(scores, legal, beta)` likho.** Dono arrays ka shape `(n, k)` hai. Do cheezein return karo:

1. gine jaane wale turns par $H_i$ ka mean (koi na gina jaaye to 0);
2. `(n, k)` shape ka array jisme har score par bonus ka khinchav ho, $\beta \cdot \partial H_i / \partial z_{ij}$, jahan $z_{ij}$ turn $i$ mein goti $j$ ka score hai. Ise turns ki ginti se bhaag nahi dena. Illegal gotiyon aur pass hue turns ke liye ye 0 hai.

Pehle derivative kaagaz par nikalo. Scores hazaaron mein ho sakte hain; koi entry `nan` ya infinite nahi honi chahiye. Inputs ko mat badalna.
