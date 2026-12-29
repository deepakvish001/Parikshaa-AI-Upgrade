Do on/off sensors par ek akela step neuron kam se kam kitne din galat ho sakta hai, ye nikaalo.

Neuron hai

$$z = w_1 \cdot x_1 + w_2 \cdot x_2 + b$$

jahan $x_1$, $x_2$ sensors (0 ya 1), $w_1$, $w_2$ weights aur $b$ bias hai. $z \ge 0$ par wo 1 bolta hai, warna 0. Weights aur bias **koi bhi** real numbers ho sakte hain.

Sensors ke chaar patterns hamesha is order mein aate hain: `00`, `01`, `10`, `11`, jahan $x_1$ pehle hai. Har pattern ke liye pata hai ki kitne din guard chahiye tha (`yes`) aur kitne din nahi (`no`). Jawab 1 us pattern ke `no` dinon par galat hai, jawab 0 uske `yes` dinon par.

**`fewest_wrong(yes, no)` likho.** Dono 4 lambai ke integer arrays hain.

**Return karo** sabse kam galat din, aur us neuron ke chaar jawab (0 ya 1, usi order mein) jo ye pata hai. Kai jawab-set barabar achhe hon, to wo return karo jo chaar digits ko ek number ki tarah padhne par pehle aata hai, yaani `0 0 1 1` pehle hai `0 1 0 0` se.
