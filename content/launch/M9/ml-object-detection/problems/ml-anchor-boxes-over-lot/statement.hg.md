Grid par har scale aur ratio ke anchor boxes bichhao, aur photo ke andar walon ko flag karo.

Grid mein `stride` × `stride` pixels ke `rows` × `cols` cells hain, to photo `cols * stride` chaudi aur `rows * stride` oonchi hai. Row $r$, column $c$ (0 se) wale cell ka beech hai

$$c_x = (c + 0.5) \cdot \text{stride}, \quad c_y = (r + 0.5) \cdot \text{stride}$$

Har cell ko har **scale** $s$ aur **ratio** $q$ (height divide width) ke liye ek anchor milta hai, sabka beech wahi, area $s^2$:

$$\frac{h}{w} = q, \quad w \cdot h = s^2$$

**`make_anchors(rows, cols, stride, scales, ratios)` likho.** `scales`, `ratios` 1-D float arrays hain. Return karo:

- anchors `(rows * cols * S * R, 4)` (`S`, `R` scales aur ratios ki ginti), har row `x1, y1, x2, y2`, photo edge par kaate bina;
- 1-D flags, anchor photo ke andar ho to true. Edge ko chhoona andar hai, aur `0.000001` tak bahar niklna bhi.

**Order:** pehle grid row 0, phir row 1, aur aage; row mein column 0 pehle; cell mein pehle scale ke saare ratios, phir doosre ke, diye order mein.
