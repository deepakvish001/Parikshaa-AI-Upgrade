Starting weights ke rule ko do ginti chahiye. **Fan-in** un taaron ki ginti hai jo ek output number tak aati hain. **Fan-out** un taaron ki ginti hai jo ek input number se nikalti hain. Convolution mein ek taar ek input number ko ek output number se jodti hai, aur kai taarein ek hi weight share karti hain, isliye weights ki table dhyaan se padhni padti hai.

Ek filter bank `in` channels padhta hai aur `out` channels deta hai. Uske filter ka har direction mein ek size hai, jaise 5 (sound), 3 by 3 (image) ya 2 by 3 by 3 (video). `groups` = g ho to input channels g barabar hisson mein kat jaate hain, aur output channels bhi: output hissa 1 **sirf** input hisse 1 se juda hai, aur aage bhi aise hi. Ek hisse ke andar har output channel har input channel se juda hai, filter ki har jagah ke liye ek baar.

Layer ke baare mein sirf uska kind, uske `groups` aur weights ki shape pata hai:

- `conv`: shape `(out, in / g, k1, k2, ...)`
- `transposed` (wo layer jo picture ko bada karti hai): shape `(in, out / g, k1, k2, ...)`

Filter sizes 0 se 3 tak ho sakte hain. Ek bhi na ho to filter ki sirf ek jagah hai, jaise dense layer mein. Taarein ye maan kar gino ki filter ek ek kadam chalta hai aur hum borders se door hain.

Starting weights ka spread phir inmein se ek hai:

- `xavier`: $\sqrt{\frac{2}{\text{fan-in} + \text{fan-out}}}$
- `he-in`: $\sqrt{\frac{2}{\text{fan-in}}}$
- `he-out`: $\sqrt{\frac{2}{\text{fan-out}}}$

**`count_wires(shape, kind, groups, rule)` likho.** `shape` whole numbers ka tuple hai. Fan-in, fan-out aur spread return karo.

Function ke aas paas ka program layers padhta hai aur result print karta hai.
