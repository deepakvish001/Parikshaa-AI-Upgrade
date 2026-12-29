Sparse autoencoder layer ka loss aur gradients nikaalo: ye har us neuron par fine lagata hai jiski batch par **mean** activity target se door ho.

**`sparse_step(X, W, b, V, c, rho, lam)` likho.** `X` mein `n` photos rows mein hain, har ek mein `d` numbers. `h` neurons hain. $\sigma(u) = 1 / (1 + e^{-u})$ har number par lagakar:

$$H = \sigma(X W + b), \quad \hat{X} = H V + c$$

`W` `(d, h)`, `b` `(h,)`, `V` `(h, d)`, `c` `(d,)` hai. **Picture loss** ek photo ke squared error ka aadha hai, batch par average:

$$\text{pic} = \frac{1}{2n} \sum_{i=1}^{n} \|\hat{x}_i - x_i\|^2$$

($\hat{x}_i$, $x_i$, $\hat{X}$ aur $X$ ki rows hain.) Neuron $j$ ka **rate** $r_j = \frac{1}{n} \sum_i H_{ij}$ hai. Target rate $\rho$, weight $\lambda$ aur natural log ke saath:

$$\text{fine} = \lambda \sum_{j=1}^{h} \left( \rho \log\frac{\rho}{r_j} + (1 - \rho) \log\frac{1 - \rho}{1 - r_j} \right)$$

**Is order mein return karo:** `pic`, `fine`, rates `(h,)`, `pic + fine` ka gradient `b` ke liye `(h,)` aur `W` ke liye `(d, h)`. `V` aur `c` fixed hain.

Koi neuron har photo par lagbhag poora on, ya off, ho sakta hai: $X W + b$ ki values size mein 500 tak jaati hain. Wahan bhi fine aur gradients sahi hone chahiye, rates ko clip kiye bina. Inputs ko mat badalna.
