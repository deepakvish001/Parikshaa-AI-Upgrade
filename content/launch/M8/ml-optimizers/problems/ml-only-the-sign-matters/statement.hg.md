Ye ek aisa training step hai jise farq nahi padta ki gradient kitna bada hai. Wo har weight se sirf ek baat poochta hai: upar ya neeche? Phir saare weights barabar chalte hain.

`grads` ki shape `(T, d)` hai, har row ek step, har column ek weight. Weights $w$ ke saath hum ek memory $m$ rakhte hain, har weight ke liye ek number, jo 0 se shuru hoti hai. Do hisse hain aur dono ka kaam alag hai: `mix` disha chunne ke kaam aata hai, `hold` memory update karne ke. Step $t$ ye karta hai, isi order mein:

$$c_i = \text{mix} \cdot m_i + (1 - \text{mix}) \cdot g_{t,i}$$

$$w_i = w_i - \text{lr} \cdot (\text{sign}(c_i) + \text{decay} \cdot w_i)$$

$$m_i = \text{hold} \cdot m_i + (1 - \text{hold}) \cdot g_{t,i}$$

$\text{sign}(c)$ positive number ke liye $1$, negative ke liye $-1$ aur zero ke liye $0$ hai. Teen baatein dhyaan do:

- $c$ is step se **pehle** wali memory se banta hai.
- Decay weight ko 0 ki taraf kheenchta hai. Wo sign ke **bahar** hai aur is step se pehle wala weight use karta hai, isliye jahan $\text{sign}(c_i)$ 0 hai wahan bhi kaam karta hai.
- Memory mein asli gradient jaata hai, $c$ nahi aur sign bhi nahi.

**`sign_steps(grads, start, lr, mix, hold, decay)` likho.** `start` shuru ke weights ka 1-D array hai. Length `d` ke do 1-D float arrays return karo: saare `T` steps ke baad ke weights aur memory. Inputs ko mat badalna: function ke aas paas ka program ye check karta hai aur badalne par `input changed` print karta hai.
