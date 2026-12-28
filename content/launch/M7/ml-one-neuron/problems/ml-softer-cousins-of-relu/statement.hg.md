Neuron pehle ek score $z$ banata hai, phir ek **activation** use modta hai. ReLU positive score ko waisa hi rakhta hai aur baaki har score ko 0 kar deta hai, isliye wahan uska slope bhi 0 hota hai. Paanch naram functions left side par thodi jaan bacha kar rakhte hain. Yahan $a$ ek diya hua positive number hai aur $e$ natural log ka base hai.

- `leaky`: $z > 0$ ho to $z$, warna $a \cdot z$.
- `elu`: $z > 0$ ho to $z$, warna $a \cdot (e^{z} - 1)$.
- `gelu`: $z \cdot \Phi(z)$, jahan $\Phi(z)$ is baat ka chance hai ki ek standard normal number $z$ ya usse kam ho.
- `silu`: $z \cdot \sigma(z)$, jahan $\sigma$ sigmoid hai.
- `softplus`: $1 + e^{z}$ ka natural log.

Do helper ye hain

$$\Phi(z) = \frac{1}{2} \cdot (1 + \text{erf}(\frac{z}{\sqrt{2}})) \qquad \sigma(z) = \frac{1}{1 + e^{-z}}$$

Function erf Python mein `math.erf` naam se taiyaar hai, ek baar mein ek number ke liye. `gelu` ke liye yahi exact form lo, koi approximation nahi.

**`bend(name, z, a)` likho.** `name` in paanch shabdon mein se ek hai, `z` 1-D float array hai aur `a` ek number, jo sirf `leaky` aur `elu` mein lagta hai. `z` jitne lambe do arrays return karo: values, aur **slopes**, yaani har score par $z$ ke hisaab se derivative. $z = 0$ par `leaky` aur `elu` ka slope $a$ hai. Scores dono taraf 1000 tak bade ho sakte hain, aur har jawab phir bhi ek aam number hona chahiye.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
