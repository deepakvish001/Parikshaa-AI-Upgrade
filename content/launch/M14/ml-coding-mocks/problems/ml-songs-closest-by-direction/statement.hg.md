Ghante ka doosra hissa: ye ek saathi ka chhota program hai. Ek lok sangeet app mein `n` gaane hain, har gaana `d` numbers se bataya gaya hai, ek row mein ek gaana. Sunne wala bhi `d` numbers se bataya gaya hai. Gaane $x$ aur sunne wale $q$ ki nazdeeki ye hai

$$s(x, q) = \frac{x \cdot q}{\|x\| \, \|q\|}$$

jahan $x \cdot q$ products ka jod hai aur $\|x\|$, $x$ ke squares ke jod ka square root hai. Agar $x$ ya $q$ poora zero ho, to nazdeeki 0 hai.

**Humne kya dekha.** Demo mein 4 gaane the, har ek ke 4 numbers, aur program ne bina shikayat jawab print kiya. Asli table par, jahan hazaaron gaane hain, wo error dekar ruk jaata hai. Ek sunne wali ye bhi kehti hai ki demo mein bhi use pehla gaana galat mila.

**Galti dhoondo aur `closest_songs(table, query, k)` ko theek karo.** `table` `(n, d)` shape ka float array hai aur `query` `(d,)` shape ka float array. Har nazdeeki 9 decimals tak round hoti hai. Sabse nazdeek `k` gaanon ke row numbers return karo, sabse nazdeek pehle, aur usi kram mein unki round ki hui nazdeeki. Jab do gaanon ki round ki hui nazdeeki barabar ho, to chhota row number pehle aata hai. Inputs ko mat badalna.

Starter mein poora program waisa hi hai jaisa humein mila. Chaho to use theek karo, chaho to function dobara likho.
