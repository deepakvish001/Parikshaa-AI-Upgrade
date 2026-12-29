Convolution layer ke weights ke shape se uska fan-in, fan-out aur weight spread nikaalo.

**Fan-in** ek output number tak pahunchne wale taaron ki ginti hai; **fan-out** ek input number se nikalne wale taaron ki. Ek taar ek input ko ek output se jodta hai, aur kai taar ek weight share karte hain.

Layer `in` channels padhti hai aur `out` channels deti hai, har direction mein filter ka ek size, jaise 5 (sound) ya 3 by 3 (image). `groups` = g ho to input aur output channels dono g barabar hisson mein katte hain: output hissa 1 **sirf** input hissa 1 se juda hai, aur aage. Hisse ke andar har output channel har input channel se juda hai, filter ki har jagah ke liye ek baar.

Layer uske kind, `groups` aur weights ke shape se di jaati hai:

- `conv`: `(out, in / g, k1, k2, ...)`
- `transposed` (picture badi karti hai): `(in, out / g, k1, k2, ...)`

Filter sizes 0 se 3 ho sakte hain; koi na ho to filter ki ek hi jagah hai, dense layer jaisi. Filter ek ek step chalta hai, borders se door, aise gino.

Spread in mein se ek hai:

- `xavier`: $\sqrt{\frac{2}{\text{fan-in} + \text{fan-out}}}$
- `he-in`: $\sqrt{\frac{2}{\text{fan-in}}}$
- `he-out`: $\sqrt{\frac{2}{\text{fan-out}}}$

**`count_wires(shape, kind, groups, rule)` likho.** `shape` whole numbers ka tuple hai. Fan-in, fan-out aur spread return karo.
