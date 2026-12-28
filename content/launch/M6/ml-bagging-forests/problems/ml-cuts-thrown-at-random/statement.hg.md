Farm office purane kheton se naye kheton ki yield jaanna chahta hai. Har column mein sabse achha cut dhoondhna dheema hai, isliye uske trees aalsi kaam karte hain: har node par wo **har column mein ek cut random phenkte hain**, in thode se cuts mein se sabse achha rakhte hain, aur bahut saare trees kismat ka asar barabar kar dete hain. Random numbers pehle se nikle hue hain, isliye sahi jawab ek hi hai.

Tree `b` **saari** rows se ugta hai:

1. Node 0 root hai aur usme har row hai. Nodes apne number ke kram mein dekhe jaate hain. Node katne par uske left bachche ko agla khaali number milta hai aur right bachche ko uske baad wala.
2. Node leaf hai agar wo depth `depth` par hai (root depth 0 par hai), ya usme `min_rows` se kam rows hain, ya uski saari yields barabar hain, ya usme har column ki ek hi value hai.
3. Warna har column $j$ ke liye **isi node ki rows mein** sabse chhoti value $\text{lo}_j$ aur sabse badi $\text{hi}_j$ lo. Jahan $\text{lo}_j < \text{hi}_j$ hai, phenka hua cut hai

$$c_j = \text{lo}_j + U_{b,k,j} \cdot (\text{hi}_j - \text{lo}_j)$$

jahan $k$ node ka number hai. $x_j \le c_j$ wali rows left jaati hain, baaki right.
4. Wo column rakho jisme variance sabse zyada girta hai. Yahan $n$ rows ki ginti hai, $\text{Var}$ unki yields ka variance hai (rows ki ginti se bhaag), aur $l$ aur $r$ left aur right side hain:

$$\text{fall} = \text{Var} - \frac{n_l}{n} \text{Var}_l - \frac{n_r}{n} \text{Var}_r$$

`1e-9` se kam farq wale falls barabar maane jaate hain, aur tab chhota column number jeetta hai. Sabse achha fall 0 ho tab bhi node kaata jaata hai.

Leaf ka jawab uski rows ki mean yield hai. Forest ka jawab uske trees ka mean hai.

**`thrown_guess(X, y, U, depth, min_rows, Q)` likho.** Shapes: `X` `(n, d)` hai, `y` `(n,)`, `U` `(B, K, d)` aur `Q` `(q, d)`. `K` har tree ke liye kaafi hai; leaf nodes aur na bane nodes ke numbers bas use nahi hote. `Q` ki rows ke `q` jawab ek 1-D array mein return karo. Inputs ko mat badalna.

`predict(forest, X)` starter mein taiyaar hai. Wo trees ki list leta hai, har tree arrays `(feature, threshold, left, right, value)` ke roop mein, aur trees ka mean deta hai. Leaf mein `left = right = -1` hota hai (feature `-1` aur threshold `0`), aur row left jaati hai jab `x[feature] <= threshold` ho.
