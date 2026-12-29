Bina weight decay, gradient ke **andar** decay (L2 wala Adam) aur **bahar** decay (AdamW) ko compare karo.

Step $t = 1, 2, \dots$ mein gradient $h_t$ ke liye (dono averages 0 se shuru):

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) h_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) h_t^2$$

$$S_t = \eta \frac{m_t / (1 - \beta_1^t)}{\sqrt{v_t / (1 - \beta_2^t)} + \epsilon}$$

Record kiye gradient $g_t$ ke saath teen runs hain:

- **none**: $h_t = g_t$, $w_t = w_{t-1} - S_t$.
- **inside**: $h_t = g_t + \lambda w_{t-1}$, $w_t = w_{t-1} - S_t$.
- **outside**: $h_t = g_t$, $w_t = w_{t-1} - \eta \lambda w_{t-1} - S_t$, step se pehle wale weight ke saath; decay averages mein kabhi nahi jaata.

Har run ke apne weights aur averages hain; $g_t$ sabke liye same.

**`compare(w, grads, lr, beta1, beta2, eps, lam)` likho.** `w` mein `d` shuru ke weights hain, `grads` `(T, d)` hai, row 0 step 1 ke liye, `lr` $\eta$ aur `lam` $\lambda$. `(2, d)` shape ke do arrays return karo, row 0 **inside**, row 1 **outside**: `final`, `T` steps ke baad ke weights, aur `pull`, **none** ke final weights minus us run ke. Inputs ko mat badalna.
