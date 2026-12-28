Ek lab fasal ke daam predict karne ke liye gradients ki apni chhoti library banati hai. Ek layer nikaalti hai

$$y = a \odot b + c$$

entry dar entry ($\odot$ matlab entry dar entry multiply), jahan `a`, `b` aur `c` ki shapes alag ho sakti hain.

**Shapes kaise milti hain.** NumPy shapes ko unke **daayein** sire se milata hai. Baayein taraf ki kami wali axis size 1 gini jaati hai. Size 1 ki axis phailti hai: uski ek hi entry us axis ki har jagah use hoti hai. Baaki saare sizes barabar hone chahiye. To shapes `(2, 1)`, `(3)` aur `()` se result ki shape `(2, 3)` banti hai, jahan `()` ek akela number hai.

**Program ko kya dena chahiye.** Baad ki layers `G` wapas deti hain, `y` ki shape mein: `G` mein $\partial L / \partial y$ hai, yaani `y` ki har entry ke liye loss $L$ ki slope. Program $\partial L / \partial a$, $\partial L / \partial b$ aur $\partial L / \partial c$ print karta hai, har ek apne array ki shape mein. Ek entry ki slope batati hai ki jab `a`, `b` ya `c` ki sirf yahi entry hile, to $L$ kitni tezi se badalta hai, layer use jahan bhi use kare:

$$\frac{\partial L}{\partial a_p} = \sum_{q} G_q \, \frac{\partial y_q}{\partial a_p}$$

jahan $q$ `y` ki saari entries par chalta hai.

Main program chaude arrays `G * b`, `G * a` aur `G` nikaalta hai, sab `y` ki shape mein, aur har ek ko `a`, `b` ya `c` ki shape mein laane ke liye `fit_back(wide, shape)` bulata hai. Main program sahi hai.

**Kya dikh raha hai.** Har gradient ki shape sahi hai, aur uski saari entries ka total bhi sahi hai. 3 rows ki table ke neeche `(4)` ya `(1, 4)` shape ka offset achha seekhta hai. `(3, 1)` shape ka row factor bakwaas seekhta hai: uski ek entry ko halka sa hilao to loss waise nahi hilta jaise gradient kehta hai.

Program chalta hai. **Pata karo kya galat hai aur `fit_back(wide, shape)` ko theek karo.** `shape` ek tuple hai, shayad khaali. Theek isi shape ka array return karo aur `wide` ko mat badalna.
