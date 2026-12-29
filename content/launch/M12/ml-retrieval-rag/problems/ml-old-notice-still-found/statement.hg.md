`find_notices(queries, notice, version, gone, vectors, k)` ko theek karo. Ye notice changes ke log par search karta hai. Ye toota hua hai: users ko purana text dikha, hataya hua notice mila, aur bhare board se bhi `k` se kam results aaye. Kuch jawab sahi hain. Data aur baaki program theek hain.

Log ki har **row** mein hai:

- `notice`: notice ka id;
- `version`: whole number; usi notice ke baad wale change ka bada hota hai;
- `gone`: 1 agar is change ne notice hataya, 0 agar text likha;
- `vector`: naye text ka vector (hataane par iska koi matlab nahi).

Rows der se aa sakti hain, isliye unke order se pata nahi chalta ki nayi kaun si hai. Kisi notice ki same version wali do rows nahi hoti. Hataya hua notice baad mein bade version ke saath phir likha ja sakta hai.

Notice ki abhi ki haalat uski **sabse badi version** wali row hai.

Har sawaal (`queries` ki row, shape `(q, d)`) ke liye **`(notice id, score)` pairs ki list return karo**: **abhi board par** maujood `k` notices jinke score sabse bade hain, best pehle. Score sawaal aur abhi wale text ke vector ka dot product hai. Barabar score: chhota notice id pehle. Board par `k` se kam notices hon to saare return karo. `vectors` ka shape `(n, d)` hai; baaki arrays ki length `n`. Inputs ko mat badalna.
