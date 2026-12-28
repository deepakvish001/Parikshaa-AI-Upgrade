Ek college library ka question helper notice board mein bhi search karta hai. Har notice ki ek id hai. Jab office koi notice likhta, badalta ya hatata hai, to ek log mein ek **row** judti hai. Row mein ye hota hai:

- `notice`: notice ki id;
- `version`: ek whole number; usi notice ke baad wale badlaav ka number bada hota hai;
- `gone`: 1 agar is badlaav ne notice hata diya, 0 agar text likha;
- `vector`: naye text ka vector (hatane wali row mein iska koi matlab nahi).

Rows log mein der se pahunch sakti hain, isliye unka kram ye nahi batata ki kaunsa badlaav naya hai. Kisi notice ki do rows ka version ek jaisa nahi hota. Hataya gaya notice baad mein bade version ke saath dobara likha ja sakta hai.

Abhi board par kya hai, ye har notice ki **sabse bade version** wali row tay karti hai.

**Starter mein function `find_notices(queries, notice, version, gone, vectors, k)` hai, par wo toota hua hai.** Students ki shikayat: "Isne pichhle mahine ki exam date dikhayi." "Isne wo notice dhoondha jo hata diya gaya tha." "Maine paanch notice maange aur do mile, jabki board bhara hua hai." Kuch questions par jawab sahi aate hain. Data aur function ke aas paas ka program theek hai.

**Function ko theek karo.** Har question ke liye, jo `(q, d)` shape wale `queries` ki ek row hai, use pairs `(notice id, score)` ki list return karni hai: **abhi board par** lage notices mein se sabse bade score wale `k`, sabse achha pehle. Score question aur abhi board par lage text ke vector ka dot product hai. Score barabar ho to chhoti notice id pehle. Agar board par `k` se kam notices hain to sab return karo. `vectors` ka shape `(n, d)` hai; baaki arrays ki lambai `n` hai. Inputs ko mat badalna.
