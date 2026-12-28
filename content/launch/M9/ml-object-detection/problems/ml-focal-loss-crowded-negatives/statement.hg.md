Traffic camera ka detector ek photo mein hazaaron anchors dekhta hai. Thode mein car hoti hai; baaki lagbhag sab mein khaali sadak, aur unmein se zyadatar pehle se aasaan hain. Har aasaan anchor ka loss chhota hai, par saath milkar wo cars ko dabaa dete hain. Focal loss aasaan walon ki awaaz kam karta hai.

`logits` ka shape `(A, C)` hai: `A` anchors aur `C` classes mein har ek ke liye ek kachcha score. `targets` ka shape bhi wahi hai, aur har entry `1` (haan), `0` (nahi) ya `-1` (**ignore**: ye entry kahin nahi ginti) hai.

Logit $z$ wali entry ke liye $p = \frac{1}{1 + \exp(-z)}$ lo. $p_t$ wo probability hai jo sahi jawab ko mili, aur $\alpha_t$ uska weight:

- target 1: $p_t = p$ aur $\alpha_t = \text{alpha}$
- target 0: $p_t = 1 - p$ aur $\alpha_t = 1 - \text{alpha}$

$$\text{focal} = -\alpha_t \cdot (1 - p_t)^{\text{gamma}} \cdot \log(p_t) \qquad \text{plain} = -\log(p_t)$$

Logarithm natural wala hai, logit 0 ka matlab theek $p = 0.5$ hai, aur har $x$ ke liye $x^0 = 1$.

**`focal_report(logits, targets, alpha, gamma, easy)` likho** jo teen numbers return kare:

1. `loss`: jo entries ignore nahi hain un sab ke `focal` ka sum, target 1 wali entries ki ginti se divide karke. Aisi koi entry na ho to 1 se divide karo.
2. `focal_share`: focal sum ka wo hissa jo **aasaan negatives** se aata hai, yaani target 0 aur $p < \text{easy}$ wali entries se.
3. `plain_share`: `plain` ke sum ke liye wahi hissa.

Share 0 se 1 tak ka number hai. Jab uske neeche wala sum `1e-12` se chhota ho, to share 0 hai.

Logits -1000 se 1000 tak jaate hain, aur loss wahan bhi sahi rehna chahiye: logit -1000 wali car ka plain loss 1000 hai. Inputs ko mat badalna.
