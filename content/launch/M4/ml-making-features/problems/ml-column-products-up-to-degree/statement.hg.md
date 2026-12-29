Purane columns ke diye degree tak ke saare products naye columns ke roop mein banao, aur gino ki wo kitne hain.

Degree $g$ ka product $g$ columns ko guna karta hai, aur ek column dobara aa sakta hai. Use column numbers ki list likho, chhote se bade, 0 se gine hue. Do columns ke liye degree 2 tak ke products hain

$$x_0,\ x_1,\ x_0 x_0,\ x_0 x_1,\ x_1 x_1$$

**Kram:** pehle degree 1 ke saare products, phir degree 2, aur aage. Ek degree ke andar lists dictionary order mein: pehla column number compare karo, phir doosra, aur aage. Ones wala koi column nahi.

Switch `once` 1 ho to ek product mein har column **zyada se zyada ek baar** aa sakta hai, isliye $x_0 x_0$ aur $x_0 x_0 x_1$ hat jaate hain. Tab columns ki ginti se upar ki degree kuch nahi jodti.

**Do functions likho.**

- `column_products(X, degree, once)`: `X` shape `(n, d)` ka float array hai. Degree 1 se `degree` tak ke $D$ products ko upar wale kram mein columns banakar `(n, D)` shape ka array return karo. Table mein 20000 rows aur 1000 se zyada products ho sakte hain, isliye plain Python loop mein ek-ek number guna karna bahut slow hai. `X` mat badalna.
- `how_many(d, degree, once)`: $D$ poore number ke roop mein return karo. Yahan `d` 1000 ho sakta hai, isliye columns list nahi kar sakte.
