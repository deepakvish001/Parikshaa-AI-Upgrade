Car detector boxes ko shunya se nahi banata. Wo **anchors** se shuru karta hai: photo par ek pattern mein rakhe pehle se bane boxes, jinhe wo baad mein khiskata aur kheenchta hai.

Network photo ko `rows` by `cols` cells ki grid mein badalta hai. Har cell `stride` by `stride` pixels ka square dhakta hai, isliye photo `cols * stride` chaudi aur `rows * stride` oonchi hai. Row $r$ aur column $c$ (dono 0 se gine hue) wale cell ka beech hai

$$c_x = (c + 0.5) \cdot \text{stride}, \quad c_y = (r + 0.5) \cdot \text{stride}$$

Har cell ko ek **scale** $s$ aur ek **ratio** $q$ ke har jode ke liye ek anchor milta hai, sabka beech ek hi hai. Ratio yaani height divided by width, aur ratio kuch bhi ho area $s^2$ hi rehta hai:

$$\frac{h}{w} = q, \quad w \cdot h = s^2$$

**`make_anchors(rows, cols, stride, scales, ratios)` likho.** `scales` aur `ratios` 1-D float arrays hain. Do arrays return karo:

- anchors, shape `(rows * cols * S * R, 4)`, jahan `S` aur `R` scales aur ratios ki ginti hain. Har row `x1, y1, x2, y2` hai, yaani left, top, right aur bottom kinare, photo ke kinare par kaate bina;
- flags ka 1-D array, true agar anchor photo ke andar hai. Kinare ko chhoona andar hai, aur zyada se zyada `0.000001` bahar nikalna bhi.

**Kram:** pehle grid ki row 0, phir row 1, aur aage. Row mein pehle column 0. Cell mein pehle scale ke saare ratios, phir doosre ke saare ratios; scales aur ratios diye gaye kram mein.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
