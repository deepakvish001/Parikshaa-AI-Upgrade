Ye method bina labels ke photos se seekhta hai. Har photo se kai tukde kaate jaate hain, jinhe **views** kehte hain. Pehle do views ko ek soft cluster assignment milta hai, yaani **code**, aur usi photo ke har doosre view ko use predict karna hota hai. Codes, loss aur cluster centres ka gradient banao.

### Setup

Ek batch mein $B$ photos hain aur har ek ke $V$ views. Network ne photo $b$ ke view $v$ ko $D$ numbers ke feature mein badal diya hai. $K$ **prototypes** hain, yaani $D$ numbers wale cluster centres. Sabse pehle har feature aur har prototype ko uski Euclidean lambai se divide karte hain. In unit vectors ko $z_{vb}$ aur $c_k$ kaho. **Score** unka dot product hai:

$$S_v[b, k] = z_{vb} \cdot c_k$$

### Codes

Codes sirf views 1 aur 2 ko milte hain. Aise view ke liye is table se shuru karo:

$$Q[b, k] = \exp(S_v[b, k] / \epsilon)$$

Phir $T$ rounds karo. Ek round mein do scaling hain, isi kram mein:

1. har **prototype** $k$: uski $B$ entries ko aise scale karo ki unka jod $1 / K$ ho,
2. har **photo** $b$: uski $K$ entries ko aise scale karo ki unka jod $1 / B$ ho.

Aakhri round ke baad poori table ko $B$ se guna karo, taaki har photo ke code ka jod 1 ho. Kam rounds mein prototypes tab sirf lagbhag barabar hote hain; yahi chahiye. $\epsilon$ ki value `0.001` tak chhoti ho sakti hai, aur table tab bhi sahi aani chahiye.

### Swapped prediction

Har view $v$ prototypes par softmax se predict karta hai, temperature $\tau$ ke saath:

$$p_v[b, k] = \frac{\exp(S_v[b, k] / \tau)}{\sum_{j} \exp(S_v[b, j] / \tau)}$$

Natural log ke saath, view $i$ ke code ke saamne view $v$ ka loss ye hai:

$$\ell(i, v) = -\frac{1}{B} \sum_{b} \sum_{k} Q_i[b, k] \cdot \log p_v[b, k]$$

Koi view apna khud ka code predict nahi karta. Poora loss ye hai:

$$L = \frac{1}{2 (V - 1)} \sum_{i = 1}^{2} \sum_{v \ne i} \ell(i, v)$$

jahan $v$, $i$ ko chhod kar saare $V$ views par chalta hai.

### Kya report hua hai

View 1 mein pehli photo ka code, loss $L$, aur **unit** prototypes $c_k$ ke liye $L$ ka gradient: yahan unke $K \cdot D$ numbers mein se har ek azaad number hai, features fixed hain, aur codes **constant** hain, chahe wo prototypes se hi bane hon.

**Teen functions likho**, har ek agle mein kaam aata hai:

- `codes(scores, eps, rounds)` $B$ rows aur $K$ columns ki table leta hai aur usi shape mein codes return karta hai.
- `scores_and_codes(views, protos, eps, rounds)` unit features, saare views ke scores aur dono code tables return karta hai.
- `swapped_loss(views, protos, eps, tau, rounds)` pehli code table, loss aur $K$ rows, $D$ columns wala gradient return karta hai.

`views` ki shape `(V, B, D)` hai, `protos` ki `(K, D)`. Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
