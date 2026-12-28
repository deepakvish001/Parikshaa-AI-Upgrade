A station has `g` trains, numbered from 0 to `g - 1`. Each has a **true delay** that nobody sees. Before looking at any record, the station master believes that a true delay $\theta$ is spread around `usual` as a bell curve with standard deviation `spread`:

$$\text{belief}(\theta) \propto \exp\left(-\frac{(\theta - \text{usual})^2}{2 \cdot \text{spread}^2}\right)$$

The register holds `n` readings. A reading $x$ of a train is its true delay plus error, a bell curve with standard deviation `noise`:

$$\text{fit}(x, \theta) \propto \exp\left(-\frac{(x - \theta)^2}{2 \cdot \text{noise}^2}\right)$$

For each train, the **believed delay** is the $\theta$ that makes the belief times the fits of all its own readings as large as possible. Its **trust** is how many minutes the believed delay goes up when every reading of that train goes up by 1 minute.

**Write `believed_delays(train, delay, g, usual, spread, noise)`.** `train` is a 1-D integer array and `delay` a 1-D float array, both of length `n`: reading `i` belongs to train `train[i]`. Return two float arrays of length `g`: the believed delays and the trusts, in the order of train numbers. A train with no reading keeps the station master's belief alone: believed delay `usual` and trust 0. Do not change the inputs.
