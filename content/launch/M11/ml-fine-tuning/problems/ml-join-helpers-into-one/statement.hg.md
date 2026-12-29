Ek hi base model se train hue `K` helper models ko bina dobara training ke ek banao. Saada average changes ko kamzor karta hai aur ulte changes ek doosre ko kaat dete hain, isliye chaar steps lo.

`base` me base model ke `d` weights hain aur `helpers` ki shape `(K, d)` hai, har row me ek helper. Saare weights whole numbers hain (asli weight ke hazaarve hisse). `tickets[k]` batata hai ki helper $k$ kitne tickets par train hua, aur $T_k$ wahi number hai.

1. **Change.** $c_{k,j} = \text{helpers}_{k,j} - \text{base}_j$.
2. **Trim.** Har helper sirf apne sabse bade absolute value wale $\lceil d \cdot \text{keep} / 100 \rceil$ changes rakhta hai; `keep` whole percent hai. Absolute values barabar hon to chhoti jagah $j$ pehle. Baaki saare changes 0 ho jaate hain.
3. **Vote.** Har jagah $j$ par jo bacha use tickets se weight dekar jodo: $v_j = \sum_k T_k \, c_{k,j}$. Jagah ki jeetne wali side $v_j$ ka sign hai. $v_j = 0$ ho to koi winner nahi.
4. **Average.** $S_j$ wo helpers hain jinka jagah $j$ ka rakha change 0 nahi aur jeetne wale sign ka hai. Joined weight hai

$$\text{joined}_j = \text{base}_j + \text{scale} \cdot \frac{\sum_{k \in S_j} T_k \, c_{k,j}}{\sum_{k \in S_j} T_k}$$

Bina winner wali jagah apna base weight rakhti hai.

Jagah **disputed** hai agar trim ke baad kam se kam ek helper ka wahan change 0 se upar aur kam se kam ek ka 0 se neeche ho.

**`join_helpers(base, helpers, tickets, keep, scale)` likho.** `d` joined weights aur disputed jagahon ki ginti return karo. Inputs ko mat badalna.
