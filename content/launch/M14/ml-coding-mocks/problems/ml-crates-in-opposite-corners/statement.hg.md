Ab phir se debug karne ki baari. Cold store ka ek camera har aam ke crate par box `x1 y1 x2 y2` lagata hai: baayan, upar ka, daayan aur neeche ka kinara, jahan `x1 ≤ x2` aur `y1 ≤ y2`. Humare paas do cameras ke boxes hain aur jaanna hai ki har jodi kitni jagah saath mein gherti hai:

$$\text{share}(A, B) = \frac{\text{area}(A \cap B)}{\text{area}(A) + \text{area}(B) - \text{area}(A \cap B)}$$

$A \cap B$ wo hissa hai jo dono boxes ke andar hai. Jo boxes sirf kinare ya kone par chhoote hain, unka saajha area kuch nahi. Agar fraction ka neeche wala hissa 0 ho, to share 0 hai.

**Humne kya dekha.** Jo crates ek doosre par chadhe hain unka number sahi aata hai. Aas paas rakhe do crates ka 0 aata hai, jaisa hona chahiye. Par photo ke aamne saamne ke konon mein, door door rakhe do crates ka share 0 se kaafi upar aata hai, aur kabhi kabhi 1 se bhi upar.

**Galti dhoondo aur `overlap_table(first, second)` ko theek karo.** `first` `(m, 4)` shape ka float array hai aur `second` `(n, 4)` shape ka. `(m, n)` shape ka array return karo: row `i`, column `j` mein `first[i]` aur `second[j]` ka share ho. Inputs ko mat badalna.

Starter mein poora program waisa hi hai jaisa humein mila. Chaho to use theek karo, chaho to function dobara likho.
