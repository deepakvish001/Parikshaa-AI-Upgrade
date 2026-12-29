Ek hidden layer wala network train karo aur gino ki usme asal mein kitne alag neurons hain.

Layer mein $H$ neurons hain aur network har row ka ek number deta hai. Row $x_i$, incoming weights $w_j$ (`W` ki row) aur outgoing weight $a_j$ ho to:

$$h_{ij} = \tanh(w_j \cdot x_i), \quad \hat{y}_i = \frac{1}{H} \sum_{j=1}^{H} a_j h_{ij}, \quad e_i = \hat{y}_i - y_i$$

Loss $N$ rows par $e_i^2$ ka mean hai, gradients ye hain

$$\frac{\partial L}{\partial a_j} = \frac{2}{N H} \sum_i e_i h_{ij}, \quad \frac{\partial L}{\partial w_j} = \frac{2}{N H} \sum_i e_i a_j (1 - h_{ij}^2) x_i$$

Ek step dono gradients same purane weights aur saari rows se nikaalta hai, phir `a` aur `W` se `rate` guna gradient ghatata hai. Bias terms nahi hain.

**`train_twins(X, y, W, a, rate, steps)` likho.** `X` ka shape `(N, D)`, `y` `(N,)`, `W` `(H, D)`, `a` `(H,)`. `steps` steps lo aur return karo:

1. training ke baad kitne alag neurons hain. Do neurons same hain jab unke outgoing weights aur saare incoming weights barabar hon (exact arithmetic mein, float ke aakhri bit tak nahi),
2. pehle step se pehle ka loss,
3. aakhri step ke baad ka loss.

Inputs ko mat badalna. Har test mein jo neurons alag shuru hote hain wo alag hi khatam hote hain.
