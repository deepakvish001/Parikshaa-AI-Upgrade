Hazaaron roz ke growth factors guna karo, jab result float ke liye bahut bada ya chhota ho sakta hai.

**`curd_size(factors)` likho.** `factors` 1-D float array hai, har din ka ek factor. Shuruaati matra theek 1 hai. Product ko aise likho:

$$f_1 \cdot f_2 \cdot \ldots \cdot f_n = m \cdot 10^{e}, \quad 1 \le m < 10$$

Ismein 300 se zyada digits, ya point ke baad 300 se zyada zeros ho sakte hain.

**`m` float mein aur `e` whole number mein return karo** (negative bhi).

- Koi factor 0 ho to `0.0` aur `0` return karo.
- `m` 6 decimals tak round karne par `10.000000` ho to `1.0` return karo aur `e` 1 badhao.

Input ko mat badalna.
