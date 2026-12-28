Ek bade trained matrix ko thode se naye numbers se adapt karna hai. Ye section uske columns ki **disha** ko low-rank update se train karta hai aur unki **lambai** ko ek ek number se. Forward pass, saare gradients aur training ka ek step banao.

### Setup

$W_0$ ek frozen matrix hai, $d$ rows aur $k$ columns ka: wo $k$ numbers ke input $x$ ko $d$ numbers ke output mein badalta hai. Hum teen cheezein train karte hain:

- $A$, $r$ rows aur $k$ columns, aur $B$, $d$ rows aur $r$ columns,
- magnitude vector $m$, $k$ numbers, $W_0$ ke har **column** ke liye ek.

### Method

Pehle low-rank update judta hai, scale $\alpha / r$ ke saath:

$$V = W_0 + \frac{\alpha}{r} \cdot B A$$

Maano $n_j$, $V$ ke **column** $j$ ki Euclidean lambai hai, uski $d$ rows par. Adapted matrix disha $V$ se leta hai aur lambai $m$ se:

$$W_{ij} = m_j \cdot \frac{V_{ij}}{n_j}$$

$N$ inputs $x$ aur unke targets $y$ ke liye output $W x$ hai aur loss ye hai:

$$L = \frac{1}{2 N} \sum_{\text{inputs}} \| W x - y \|^2$$

yaani squares $d$ outputs par jodte hain aur average sirf inputs par lete hain.

### Gradients

$m$, $A$ aur $B$ ke liye $L$ ke gradients do modes mein aate hain:

- `full`: asli gradient. $n_j$, $V$ par tika hai, isliye $A$ aur $B$ par bhi.
- `frozen`: memory bachane wala roop. Differentiate karte samay har $n_j$ ko uski abhi ki value par **constant** maante hain. Forward pass aur loss nahi badalte.

### Kya report hua hai

Loss $L$, gradients, aur seedhe gradient descent ke **ek** step ke baad ka loss: $m$, $A$ aur $B$ apne gradient ke $-\eta$ guna hilte hain, sab ek saath. Naya loss naye $V$ aur uske columns ki **nayi** lambai se banta hai, dono modes mein.

**Teen functions likho**, har ek agle mein kaam aata hai:

- `adapted(w0, a, b, m, alpha)` $V$, lambaiyan $n$ aur matrix $W$ return karta hai.
- `gradients(w0, a, b, m, alpha, x, y, mode)` loss aur `m`, `a`, `b` ke gradients isi kram mein return karta hai.
- `dora_step(w0, a, b, m, alpha, x, y, mode, lr)` loss, teeno gradients aur step ke baad ka loss return karta hai.

`x` ki har row mein ek input hai, `y` ki har row mein ek target. Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
