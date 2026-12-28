Neuron pehle ek score $z$ banata hai, jo koi bhi number ho sakta hai. Phir **activation**, yaani ek tay function, score ko neuron ke output mein badalta hai. Step function sirf 0 ya 1 bolta hai. Yahan ke teen activations beech ki values bhi de sakte hain, ya badi values bhi.

- **sigmoid** har score ko 0 se 1 ke beech mod deta hai:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

- **tanh** har score ko −1 se 1 ke beech mod deta hai:

$$\tanh(z) = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}$$

- **relu** positive score ko waisa hi rakhta hai aur baaki har score ko 0 bana deta hai:

$$\text{relu}(z) = \max(0, z)$$

Yahan $e$ ek tay number 2.71828… hai, aur `np.exp(a)` se $e^{a}$ milta hai.

**`bend(scores, name)` likho.** `scores` shape `(n,)` ka float array hai aur `name` `sigmoid`, `tanh` ya `relu` hai. Shape `(n,)` ka float array return karo: har score ka activation. Scores −1000 se 1000 tak jaate hain, aur har ek ke liye jawab ek aam number hona chahiye.

Function ke aas paas ka program cases padhta hai aur results print karta hai.
