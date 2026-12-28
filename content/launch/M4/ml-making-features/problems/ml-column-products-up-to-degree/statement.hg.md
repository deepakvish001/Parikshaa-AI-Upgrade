Guwahati ke ek hostel ka warden har room ke electricity units ka andaza kuch columns se lagata hai: fans, lamps, hours. Bill na akele fans se chalta hai na akele hours se, balki fans **guna** hours se. Isliye use naye columns chahiye: purane columns ke saare products.

Degree $g$ ka product $g$ columns ko guna karta hai, aur ek hi column dobara bhi aa sakta hai. Use uske column numbers ki list ki tarah likho, chhote se bade, ginti 0 se. Do columns ho to degree 2 tak ke products hain

$$x_0,\ x_1,\ x_0 x_0,\ x_0 x_1,\ x_1 x_1$$

**Kram:** pehle degree 1 ke saare products, phir degree 2, aur aage aise hi. Ek degree ke andar lists dictionary ke kram mein hain: pehla column number compare karo, phir doosra, aur aage. Ones ka koi column nahi hai.

Agar switch `once` 1 ho, to ek product mein har column **zyada se zyada ek baar** aa sakta hai, isliye $x_0 x_0$ aur $x_0 x_0 x_1$ bhi hat jaate hain. Tab columns ki ginti se upar ki degree kuch nahi jodti.

**Do functions likho.**

- `column_products(X, degree, once)`: `X` shape `(n, d)` ka float array hai. Shape `(n, D)` ka array return karo jismein degree 1 se `degree` tak ke $D$ products columns hon, upar wale kram mein. Table mein 20000 rooms aur 1000 se zyada products ho sakte hain, isliye plain Python loop mein ek ek number guna karna bahut dheema hai. `X` ko mat badalna.
- `how_many(d, degree, once)`: $D$ ko whole number ki tarah return karo. Yahan `d` 1000 bhi ho sakta hai, isliye columns ki list nahi ban sakti.

Functions ke aas paas ka program cases padhta hai. Har table ke columns ki ginti, har column ka mean aur aakhri row print karta hai.
