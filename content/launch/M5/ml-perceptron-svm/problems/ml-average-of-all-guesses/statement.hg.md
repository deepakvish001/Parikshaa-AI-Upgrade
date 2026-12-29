Meethe (`1`) aur khatte (`-1`) aam alag karne wale **averaged perceptron** ka lazy implementation theek karo.

Numbers $x$ aur label $y$ wale aam ke liye rule ke weights $w$ aur bias $b$ hain, shuru mein sab 0. Aam rows ke kram mein dikhaye jaate hain, aur poori list `passes` baar. Har ek par:

- $y\,(w \cdot x + b) \le 0$ ho to galti hai: $w_{\text{new}} = w + y\,x$ aur $b_{\text{new}} = b + y$;
- warna $w$ aur $b$ waise hi.

$T = n \cdot \text{passes}$ kul kitni baar aam dikhaya gaya, aur $w_s$, $b_s$ showing number $s$ handle hone ke theek baad ki values. Average rule hai

$$\bar{w} = \frac{1}{T}\sum_{s=1}^{T} w_s, \qquad \bar{b} = \frac{1}{T}\sum_{s=1}^{T} b_s$$

Saare passes hamesha hote hain, chahe kisi pass mein galti na ho.

Starter ka `average_rule(X, y, passes)` $\bar{w}$ aur $\bar{b}$ return kare, jod ko lazy tareeke se rakhkar taaki zyada steps sasti hon. Ye bina error ke chalta hai aur kuch data par bilkul sahi hai, par zyadatar par galat, aur lambi training se bhi nahi sudharta.

**`average_rule(X, y, passes)` theek karo.** `X` `(n, d)` shape ka integer array hai aur `y` ka `(n,)`. Ek line badal sakte ho ya dobara likh sakte ho. Inputs mat badalna.
