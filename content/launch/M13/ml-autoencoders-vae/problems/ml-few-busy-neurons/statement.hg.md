Ek photo lab ko aisi hidden layer chahiye jismein har neuron sirf thodi photos par on ho. Jis neuron ki batch par **mean** activity target se door ho, us par jurmaana lagta hai.

`X` ki rows mein `n` photos hain, har ek mein `d` numbers. Layer mein `h` neurons hain. Har number par $\sigma(u) = 1 / (1 + e^{-u})$ lagakar,

$$H = \sigma(X W + b), \quad \hat{X} = H V + c$$

`W` ki shape `(d, h)` hai, `b` ki `(h,)`, `V` ki `(h, d)` aur `c` ki `(d,)`. **Picture loss** ek photo ke squared error ka aadha hai, batch par average kiya hua:

$$\text{pic} = \frac{1}{2n} \sum_{i=1}^{n} \|\hat{x}_i - x_i\|^2$$

jahan $\hat{x}_i$ aur $x_i$ matrix $\hat{X}$ aur $X$ ki rows hain. Neuron $j$ ka **rate** uski mean activity hai, $r_j = \frac{1}{n} \sum_i H_{ij}$. Target rate $\rho$, weight $\lambda$ aur natural log ke saath **jurmaana** (fine) hai

$$\text{fine} = \lambda \sum_{j=1}^{h} \left( \rho \log\frac{\rho}{r_j} + (1 - \rho) \log\frac{1 - \rho}{1 - r_j} \right)$$

**`sparse_step(X, W, b, V, c, rho, lam)` likho.** Isi kram mein return karo: `pic`, `fine`, rates (shape `(h,)`), `b` ke liye `pic + fine` ka gradient (shape `(h,)`) aur `W` ke liye `pic + fine` ka gradient (shape `(d, h)`). `V` aur `c` yahan tay rehte hain.

Neuron har photo par lagbhag poora on, ya lagbhag poora off ho sakta hai: $X W + b$ ke numbers ka size 500 tak jaata hai. Fine aur gradients wahan bhi sahi hone chahiye, rates ko clip kiye bina. Inputs ko mat badalna.
