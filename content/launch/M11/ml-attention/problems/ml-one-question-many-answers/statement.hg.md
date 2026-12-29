Ek query ke liye `n` speakers par attention nikaalo: softmax weights aur values ka **mix**.

- **Query** `q` `d` numbers ki list hai jo batati hai ki listener kya dhoondh raha hai.
- Speaker ki **key**, wo bhi `d` numbers, batati hai ki wo kis baare me bolta hai.
- Speaker ki **value**, `m` numbers, wo hai jo listener us speaker se le jaata hai.

Pehle har speaker ko ek **score** milta hai, query aur key ka dot product (number se number guna karke jodo):

$$s_i = \sum_{j=1}^{d} q_j \cdot K_{ij}$$

Softmax scores ko positive weights me badalta hai jinka jod 1 hai, aur weights values ko mix karte hain:

$$w_i = \frac{\exp(s_i)}{\sum_{k=1}^{n} \exp(s_k)} \qquad out = \sum_{i=1}^{n} w_i \cdot V_i$$

**`one_answer(q, K, V)` likho.** `q` ki shape `(d,)`, `K` ki `(n, d)` aur `V` ki `(n, m)` hai, sab float64; `K` ki row `i` aur `V` ki row `i` speaker `i` ki hain. **Do arrays return karo:** weights, shape `(n,)`, aur mix, shape `(m,)`. Scores kisi cheez se bhaag nahi hote. Wo das lakh tak bade ya minus das lakh tak chhote ho sakte hain, phir bhi answer sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
