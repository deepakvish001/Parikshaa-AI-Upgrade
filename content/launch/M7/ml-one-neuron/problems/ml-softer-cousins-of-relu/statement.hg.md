Paanch activation functions aur unke slopes nikaalo. ReLU jahan score ko 0, yaani band kar deta hai, ye thoda signal bachate hain.

Yahan $a$ diya hua positive number hai aur $e$ natural log ka base.

- `leaky`: $z > 0$ par $z$, warna $a \cdot z$.
- `elu`: $z > 0$ par $z$, warna $a \cdot (e^{z} - 1)$.
- `gelu`: $z \cdot \Phi(z)$, jahan $\Phi(z)$ ye chance hai ki standard normal number $z$ se bada na ho.
- `silu`: $z \cdot \sigma(z)$, jahan $\sigma$ sigmoid hai.
- `softplus`: $1 + e^{z}$ ka natural log.

Do helpers hain

$$\Phi(z) = \frac{1}{2} \cdot (1 + \text{erf}(\frac{z}{\sqrt{2}})) \qquad \sigma(z) = \frac{1}{1 + e^{-z}}$$

erf Python mein `math.erf` hai, ek baar mein ek number ke liye. `gelu` ke liye yahi exact form lagao, approximation nahi.

**`bend(name, z, a)` likho.** `name` in paanch words mein se ek hai, `z` 1-D float array hai aur `a` number hai jo sirf `leaky` aur `elu` use karte hain.

**Return karo** `z` jitne lambe do arrays: values, aur **slopes** ($z$ ke hisaab se derivative). $z = 0$ par `leaky` aur `elu` ka slope $a$ hai. Scores dono taraf 1000 tak ho sakte hain, aur har jawab phir bhi aam number hona chahiye.
