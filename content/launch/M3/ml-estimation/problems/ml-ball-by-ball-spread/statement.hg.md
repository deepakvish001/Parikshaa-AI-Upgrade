Ek cricket board har ball ka time aisi clock se leta hai jo saalon pehle shuru hui thi, isliye reading das crore seconds ke paas ho sakti hai. Scorers notebooks rakhte hain, aur notebook mein readings ke liye jagah nahi hai. Wo sirf **kuch hi numbers** rakh sakti hai, chahe usne kitni bhi balls dekhi hon.

Starter ki class `Spread` ek notebook hai:

- `add(values)`: nayi readings ka 1-D float array note karo (kam se kam ek).
- `absorb(other)`: doosri notebook ne jo kuch dekha hai wo sab le lo, jaise uski readings yahan bhi add hui hon. `other` khud nahi badalti.
- `report()`: readings ki ginti $n$, unka mean $\bar{x}$ aur unka variance return karo, jo yahan $n$ se divide hota hai. Jis notebook ne kuch nahi dekha wo `0, 0.0, 0.0` batati hai.

$$\text{variance} = \frac{1}{n} \sum_{i=1}^{n} (x_i - \bar{x})^2$$

**Class kharaab hai. Use theek karo**; notebook kya rakhti hai, ye tum badal sakte ho. Scorers ne ye dekha:

- practice mein, jab clock 0 se shuru hui, sirf `add` wali notebook sahi thi, par asli clock par variance 0 aaya, ya 0 se neeche, ya kai guna zyada;
- 200 balls wali notebook ne 2 balls wali ko absorb kiya to mean bhi galat ho gaya;
- nayi notebook se report maangte hi program ruk gaya.

Notebooks ek doosre ko baar baar absorb karti hain, isliye ginti $10^{15}$ tak ja sakti hai: readings ko store karna mumkin nahi. Class ke aas paas ka program sahi hai.
