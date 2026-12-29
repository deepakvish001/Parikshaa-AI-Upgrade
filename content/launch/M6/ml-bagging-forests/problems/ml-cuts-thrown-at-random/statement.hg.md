Ek forest ugao jisme har node **har column par ek random cut** aazmaata hai aur sabse achha rakhta hai, pehle se nikle random numbers se.

Tree `b` **saari** rows se banta hai:

1. Node 0 root hai, saari rows ke saath. Nodes number ke kram mein. Kate node ka left child agla khaali number leta hai aur right child uske baad wala.
2. Node leaf hai agar depth `depth` par ho (root 0), `min_rows` se kam rows hon, saare targets barabar hon, ya har column mein ek hi value ho.
3. Warna har column $j$ ke liye **is node ki rows mein** sabse chhota $\text{lo}_j$ aur sabse bada $\text{hi}_j$ lo. Jahan $\text{lo}_j < \text{hi}_j$, cut hai

$$c_j = \text{lo}_j + U_{b,k,j} \cdot (\text{hi}_j - \text{lo}_j)$$

$k$ node number hai. $x_j \le c_j$ wali rows left jaati hain.

4. Variance mein sabse badi girawat wala column rakho ($n$ rows ginta hai, $\text{Var}$ targets ka variance, rows ki ginti se bhaag; $l$ aur $r$ left aur right):

$$\text{fall} = \text{Var} - \frac{n_l}{n} \text{Var}_l - \frac{n_r}{n} \text{Var}_r$$

`1e-9` se kam farak wale falls barabar; tab chhota column number. Best fall 0 ho tab bhi node kat-ta hai.

Leaf apni rows ke targets ka mean deta hai, forest apne trees ka mean.

**`thrown_guess(X, y, U, depth, min_rows, Q)` likho.** Shapes: `X` `(n, d)`, `y` `(n,)`, `U` `(B, K, d)`, `Q` `(q, d)`. `K` har tree ke liye kaafi bada hai; leaves aur unused nodes ke numbers use nahi hote. `Q` ki rows ke **`q` jawab** 1-D array mein **return karo**. Inputs mat badalna.

Starter mein `predict(forest, X)` hai: ye trees ki list leta hai arrays `(feature, threshold, left, right, value)` ke roop mein aur trees ka mean deta hai. Leaf mein `left = right = -1` (feature `-1`, threshold `0`), aur row left jaati hai jab `x[feature] <= threshold`.
