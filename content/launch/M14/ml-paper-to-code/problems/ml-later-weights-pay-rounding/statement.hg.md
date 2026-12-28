Layer ke har weight ko sabse paas ke mark par round karna aasaan hai par nuksaan wala: output mein galtiyan judti jaati hain. Ye section ek baar mein ek column round karta hai aur jo columns abhi azaad hain unse nuksaan theek karwata hai. Jaisa likha hai waisa banao.

### Setup

Ek linear layer ka weight matrix $W$ hai, shape $(r, d)$, aur input $x$ par output $W x$ hai. $X$ ka shape $(n, d)$ hai; har row ek input hai jo layer ke chalte waqt dekha gaya. Round kiye matrix $Q$ ko in inputs par output ke mean squared badlaav se naapte hain:

$$E(Q) = \frac{1}{n \cdot r} \sum_{a=1}^{n} \sum_{i=1}^{r} \left( \sum_{j=1}^{d} X_{aj} \cdot (W_{ij} - Q_{ij}) \right)^2$$

Yahan $W$ hamesha wahi matrix hai jo diya gaya tha.

### Method

**Marks.** $W$ ki har row ke apne $2^b$ marks hain, jahan $b$ bits ki ginti hai. $lo$ 0 aur row ke sabse chhote weight mein se chhota hai, aur $hi$ 0 aur row ke sabse bade weight mein se bada. Phir

$$s = \frac{hi - lo}{2^b - 1}, \qquad z = \text{round}\left(\frac{-lo}{s}\right)$$

Zeros ki row ko $s = 1$ aur $z = 0$ milta hai. Number $w$ ka code $c = \text{round}(w / s) + z$ hai, 0 se neeche ho to 0 kar do aur $2^b - 1$ se upar ho to wahi. Uski rounded value $s \cdot (c - z)$ hai. Aadha upar round hota hai: $\text{round}(v) = \lfloor v + 0.5 \rfloor$. Saari rows ke marks sabse pehle, diye hue $W$ se tay hote hain aur kabhi nahi badalte.

**Curvature.** $H = \frac{1}{n} X^\top X$ lo. Jis column $j$ mein $H_{jj} = 0$ hai wo **dead** hai: $H_{jj} = 1$ rakho aur column $j$ ke weights 0 kar do. Uske baad $\lambda$ diagonal ki $d$ entries ke mean ka `percent` sauvaan hissa hai, aur $H$ ki har diagonal entry mein $\lambda$ jodo.

**Rounding.** Weights ki copy par kaam karo, jisme dead columns pehle se 0 hain. Columns ko $j = 0, 1, \dots, d - 1$ ke kram mein lo. $P$ **$H$ ke us block ka inverse hai jiski rows aur columns $j, j + 1, \dots, d - 1$ hain**, aur $P_{jk}$ columns $j$ aur $k$ wali entry hai. Har row $i$ ke liye abhi ki value $w_{ij}$ ko row $i$ ke marks se $q_{ij}$ par round karo, phir row ke har baad wale weight, $k > j$, ko hatao:

$$w_{ik} \leftarrow w_{ik} - (w_{ij} - q_{ij}) \cdot \frac{P_{jk}}{P_{jj}}$$

### What is reported

Tumhare functions ke aas paas ka program $\lambda$, seedhi rounding ka error $E$ (har diya hua weight akela, unhi marks se round), method ka error $E$, aur method ke codes print karta hai.

**Teen functions likho, har ek agle mein kaam aata hai:**

- `marks(W, bits)` `s` aur `z` return karta hai, dono ka shape `(r,)`.
- `curvature(X, percent)` $\lambda$ joda hua $H$, $\lambda$, aur `dead` return karta hai, `(d,)` shape ka boolean array.
- `compress(W, X, bits, percent)` $\lambda$, codes ka integer array, shape `(r, d)`, aur unki rounded values `Q` return karta hai. Inputs ko mat badalna.

`Q` mein dead columns mein bhi code ki value hoti hai; unke inputs 0 hain, isliye $E$ mein unki ginti nahi hoti.
