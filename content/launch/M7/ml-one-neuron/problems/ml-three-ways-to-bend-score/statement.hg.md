Har score par teen activation functions mein se ek lagao.

- **sigmoid** har score ko 0 se 1 ki range mein laata hai:

$$\sigma(z) = \frac{1}{1 + e^{-z}}$$

- **tanh** har score ko −1 se 1 ki range mein laata hai:

$$\tanh(z) = \frac{e^{z} - e^{-z}}{e^{z} + e^{-z}}$$

- **relu** positive score ko waisa hi rakhta hai aur baaki har score ko 0 bana deta hai:

$$\text{relu}(z) = \max(0, z)$$

Yahan $e$ 2.71828… hai, aur `np.exp(a)` $e^{a}$ deta hai.

**`bend(scores, name)` likho.** `scores` `(n,)` shape ka float array hai aur `name` `sigmoid`, `tanh` ya `relu` hai.

**Return karo** `(n,)` shape ka float array: har score ka activation. Scores −1000 se 1000 tak jaate hain, aur har ek ke liye jawab aam number hona chahiye.
