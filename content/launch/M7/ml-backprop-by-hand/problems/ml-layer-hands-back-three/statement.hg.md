`X` ki har row ek mithai ke dabbe ko `d_in` numbers mein batati hai. Network ki ek layer use `d_out` scores mein badalti hai:

$$Z = X W + b$$

Yahan `X` ka shape `(n, d_in)` hai, har dabbe ki ek row, `W` ka shape `(d_in, d_out)` hai, `b` ka shape `(d_out,)` hai aur wo har row mein judta hai, aur `Z` ka shape `(n, d_out)` hai.

Ek akela number $L$, yaani loss, baad mein poore `Z` se nikalta hai. Aage ki layers `G` pehle hi peeche bhej chuki hain, jiska shape `Z` jaisa hai: $G_{rj} = \frac{\partial L}{\partial Z_{rj}}$ batata hai ki score $Z_{rj}$ badhe to $L$ kitni tezi se badhta hai. $L$ rows ke saath jo bhi karta hai (sum, mean), wo `G` ke **andar pehle se** hai.

**`hand_back(X, W, G)` likho.** Teen arrays return karo, yaani layer mein gayi har cheez ke liye $L$ ke gradients:

- `dW`, shape `(d_in, d_out)`, jisme $\frac{\partial L}{\partial W_{ij}}$ hai
- `db`, shape `(d_out,)`, jisme $\frac{\partial L}{\partial b_j}$ hai
- `dX`, shape `(n, d_in)`, jisme $\frac{\partial L}{\partial X_{ri}}$ hai

Bias `b` function ko nahi milta, kyunki uski values se koi jawab nahi badalta.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
