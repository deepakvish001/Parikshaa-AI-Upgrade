Bade weights ko aksar har step mein thoda chhota kiya jaata hai, $\lambda$ taakat ke saath. Ye karne ki do jagah hain, aur team apne hi gradients par dekhna chahti hai ki har jagah kya karti hai.

Saare runs ka step ek jaisa hai. Step $t = 1, 2, \dots$ mein gradient $h_t$ ho to (dono averages 0 se shuru):

$$m_t = \beta_1 m_{t-1} + (1 - \beta_1) h_t \qquad v_t = \beta_2 v_{t-1} + (1 - \beta_2) h_t^2$$

$$S_t = \eta \frac{m_t / (1 - \beta_1^t)}{\sqrt{v_t / (1 - \beta_2^t)} + \epsilon}$$

Record kiye hue gradient $g_t$ ke saath teen runs ye hain:

- **none**: $h_t = g_t$ aur $w_t = w_{t-1} - S_t$. Kuch chhota nahi kiya jaata.
- **inside**: $h_t = g_t + \lambda w_{t-1}$ aur $w_t = w_{t-1} - S_t$. Chhota karna gradient ka hi hissa hai.
- **outside**: $h_t = g_t$ aur $w_t = w_{t-1} - \eta \lambda w_{t-1} - S_t$. Chhota karna step se pehle wale weight se hota hai aur averages mein kabhi nahi jaata.

Har run ke apne weights $w$ aur apne averages hain. Record kiya hua $g_t$ teeno ke liye wahi hai.

**`compare(w, grads, lr, beta1, beta2, eps, lam)` likho.** `w` mein har run ke `d` shuruaati weights hain, `grads` ka shape `(T, d)` hai aur row 0 step 1 ki hai, `lr` yaani $\eta$ aur `lam` yaani $\lambda$. `(2, d)` shape ke do arrays return karo, row 0 **inside** ki aur row 1 **outside** ki: `final`, `T` steps ke baad ke weights, aur `pull`, **none** ke aakhri weights minus us run ke. Inputs ko mat badalna.
