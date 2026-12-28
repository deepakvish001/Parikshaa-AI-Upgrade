Neeche is problem ke liye likha gaya ek method section hai. **Usse attention layer banao.**

### Setup

Ek attention head even lambai $d$ ke vectors padhta hai. Unke numbers jodiyon mein hain: pair $j$ mein number $2j$ aur $2j + 1$ hain, $j = 0, \dots, d/2 - 1$ ke liye. Position $p$ wale token ki query aur key ka pair $j$ angle $p \cdot \theta_j$ se ghumta hai, jahan $\theta_j = \text{base}^{-2j/d}$, aur angle $\varphi$ se ghumna matlab

$$(x, y) \rightarrow (x \cos\varphi - y \sin\varphi,\ x \sin\varphi + y \cos\varphi)$$

Model ki training $L$ tokens ke texts par hui thi. Ab use bina nayi training ke $N$ tokens ke texts padhne hain. Stretch $s = \max(1, N / L)$ hai.

### Method

**Nayi speeds.** Pair $j$ ki wavelength $\lambda_j = 2\pi / \theta_j$ hai, yaani ek poore chakkar mein kitni positions. Training mein is pair ne ek text par $r_j = L / \lambda_j$ chakkar lagaye. $r_j$ par ek ramp batata hai ki purani speed ka kitna hissa bachega:

$$\gamma_j = \frac{r_j - \alpha}{\beta - \alpha}, \quad \text{cut to the range 0 to 1}$$

yaani is range se bahar jaaye to kinare par ruk jaata hai. Nayi speed purani speed aur $s$ guna dheemi speed ka mel hai:

$$\theta'_j = (1 - \gamma_j) \frac{\theta_j}{s} + \gamma_j \theta_j$$

**Tez scores.** Lambe text par softmax phail jaata hai. Iske khilaf har query vector **aur** har key vector ko, ghumane ke baad, isse guna karte hain:

$$c = 0.1 \ln(s) + 1$$

**Attention.** Query $i$ aur key $j$ ka score in do vectors ka dot product hai, $\sqrt{d}$ se divide karke. Token $i$ khud ko aur apne se pehle wale tokens ko dekhta hai, baad walon ko kabhi nahi. Weights $a_{ij}$ uske dekhe hue tokens ke scores ka softmax hain, aur output $\sum_j a_{ij} v_j$ hai. Value vectors $v_j$ na ghumte hain na scale hote hain.

### Kya report hota hai

- Har pair ka **wave stretch** $\lambda'_j / \lambda_j$, jahan $\lambda'_j = 2\pi / \theta'_j$ nayi wavelength hai.
- Factor $c$, aur **mean entropy**: saare tokens $i$ par $-\sum_j a_{ij} \ln a_{ij}$ ka mean, jahan $0 \cdot \ln 0 = 0$.
- Har token ka output.

**Teen functions likho:**

- `new_speeds(d, L, N, base, alpha, beta)`: $d/2$ speeds $\theta'_j$ ka array aur number $c$ return karo.
- `turn(x, pos, speeds)`: `x` ki shape `(n, d)` aur `pos` ki `(n,)` hai. Ghumi hui rows return karo, shape `(n, d)`.
- `attend(Q, K, V, pos, speeds, c)`: weights return karo, shape `(n, n)`, jo tokens nahi dikhte unke liye 0, aur outputs, shape `(n, m)`.

Inputs ko mat badalna. Scores bade ho sakte hain, isliye seedha `exp` overflow kar sakta hai. Functions ke aas paas ka program cases padhta hai, tumhare nateejon se wave stretch aur entropy nikalta hai aur print karta hai.
