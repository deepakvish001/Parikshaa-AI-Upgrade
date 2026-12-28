Class ki ek charcha mein ek sunne wali ke paas ek sawaal hai, aur `n` bolne walon ke paas kehne ko kuch hai. Wo kisi ek ko nahi chunti. Wo sabka **mix** leti hai, aur jo uske sawaal se zyada mel khaate hain unka hissa bada hota hai.

Yahan teen shabd naye hain:

- **query** `q`, `d` numbers ki list, batati hai ki sunne wali kya dhoondh rahi hai;
- har bolne wale ki **key**, ye bhi `d` numbers, batati hai ki wo kis baare mein bol raha hai;
- har bolne wale ki **value**, `m` numbers, wo cheez hai jo sunne wali usse lekar jaati hai.

Pehle har bolne wale ko ek **score** milta hai, yaani query aur key ka dot product (number se number guna karo aur jodo):

$$s_i = \sum_{j=1}^{d} q_j \cdot K_{ij}$$

Softmax in scores ko weights mein badalta hai, jo positive hote hain aur jinka jod 1 hota hai. Phir weights se values milti hain:

$$w_i = \frac{\exp(s_i)}{\sum_{k=1}^{n} \exp(s_k)} \qquad out = \sum_{i=1}^{n} w_i \cdot V_i$$

**`one_answer(q, K, V)` likho.** `q` ka shape `(d,)`, `K` ka `(n, d)` aur `V` ka `(n, m)` hai, sab float64; `K` ki row `i` aur `V` ki row `i` bolne wale `i` ki hain. Do arrays return karo: weights, shape `(n,)`, aur mix, shape `(m,)`. Scores ko kisi cheez se divide nahi karna. Score das lakh tak bada ya minus das lakh tak chhota ho sakta hai, tab bhi jawab sahi hona chahiye. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
