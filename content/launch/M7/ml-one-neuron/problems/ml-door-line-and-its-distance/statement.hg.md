Har point ke liye neuron ki decision line se uski signed doori aur line ka sabse paas wala point nikaalo.

Point $x = (x_1, \dots, x_d)$ ke liye neuron ka score hai

$$z = w_1 x_1 + w_2 x_2 + \dots + w_d x_d + b$$

jahan $w_j$ weights aur $b$ bias hai. $z = 0$ wale saare points **line** banate hain (do se zyada readings hon to ye ek flat surface hai, phir bhi ise line kehte hain).

- **Sabse paas wala point** line ka wo point hai jiski $x$ se seedhi (Euclidean) doori sabse kam hai.
- **Signed distance** wahi doori hai, $z > 0$ par plus, $z < 0$ par minus, aur line par 0.

**`line_distance(X, w, b)` likho.** `X` `(n, d)` shape ka float array hai, har row ek point, `w` ka shape `(d,)` hai aur `b` float hai.

**Return karo** signed distances, shape `(n,)`, aur sabse paas wale points, shape `(n, d)`. **Saare weights 0** hon to koi line nahi hai: har doori 0 hai aur $x$ ka sabse paas wala point $x$ khud hai. `X` ya `w` ko mat badalna.
