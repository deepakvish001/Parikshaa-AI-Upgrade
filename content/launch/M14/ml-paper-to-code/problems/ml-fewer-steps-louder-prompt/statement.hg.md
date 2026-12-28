Ek image model kuch hi steps mein noise ko picture banata hai. Prompt par zyada zor dene se picture saaf hoti hai, par pixel values apni range se bahar bhaag jaati hain. Neeche is problem ke liye likhe gaye section mein iska ilaaj hai. Text padhkar use banao.

### Setup

$B$ images ek saath banti hain, har ek $D$ pixels ki row hai jo ant mein -1 aur 1 ke beech honi chahiye. Image $b$ se class $c_b$ dikhane ko kaha gaya hai. Levels $a_1 < a_2 < \ldots < a_S$ batate hain ki har step par kitni picture bachi hai, aur $a_{S+1} = 1$ saaf picture hai. Level $a$ par noisy image hai

$$x = \sqrt{a} \cdot x_0 + \sqrt{1 - a} \cdot \epsilon$$

jahan $x_0$ saaf image aur $\epsilon$ noise hai. Pehla $x$, level $a_1$ par, diya hua hai.

**Network diya hua hai.** Starter mein `network(x, a, bank, keep)` noise ka apna andaaza return karta hai, shape `(B, D)`. Ye ek chhota par exact network hai: ise sirf `bank` ki `N` pictures pata hain, aur image `b` ke liye sirf wo jinka `keep[b, i]` true hai. **Conditional** andaaza $\epsilon_c$ maangi gayi class ki pictures rakhta hai, **free** andaaza $\epsilon_f$ sab rakhta hai.

### Method

$s = 1, \ldots, S$ ke liye ye karo. $a = a_s$ aur $a' = a_{s+1}$ likho.

**Guidance.** Weight $w$ ke saath,

$$\hat\epsilon = \epsilon_f + w \cdot (\epsilon_c - \epsilon_f)$$

**Clean image.** Noisy image ke formula ko $x_0$ ke liye hal karo:

$$\hat x_0 = \frac{x - \sqrt{1 - a} \cdot \hat\epsilon}{\sqrt{a}}$$

**Dynamic threshold.** **Har image ke liye alag**, $u$ us image ki $D$ values $|\hat x_0|$ ka $q$-quantile hai: unhe sort karo, 0 se ginkar position $q \cdot (D - 1)$ lo, aur do jagahon ke beech seedha interpolate karo. Phir

$$\tau = \max(1, u), \qquad \tilde x_0 = \frac{\text{clip}(\hat x_0, -\tau, \tau)}{\tau}$$

**Noise again.** Clean image badal gayi, isliye purana noise ab uska nahi raha. Step wo noise leta hai jo $x$ aur $\tilde x_0$ dono ke saath baithta hai:

$$\tilde\epsilon = \frac{x - \sqrt{a} \cdot \tilde x_0}{\sqrt{1 - a}}$$

**Step.** $\eta$ 0 (koi naya noise nahi) se 1 tak hai,

$$\sigma = \eta \cdot \sqrt{\frac{1 - a'}{1 - a}} \cdot \sqrt{1 - \frac{a}{a'}}$$

$$x \leftarrow \sqrt{a'} \cdot \tilde x_0 + \sqrt{1 - a' - \sigma^2} \cdot \tilde\epsilon + \sigma \cdot z_s$$

jahan $z_s$ diya hua noise hai, shape `(B, D)`. Aakhri step mein $a' = 1$ hai, isliye $\sigma = 0$ aur naya $x$ khud $\tilde x_0$ hai; $z_S$ hota hi nahi.

### Kya report hota hai

Har step aur image ka $\tau$, aur aakhri images.

**Teen functions likho.** `threshold(x0, q)` $\tilde x_0$ aur `B` values $\tau$ ka array return karta hai. `step(x, eps, a, a_next, eta, z, q)` guided noise se shuru karke naya $x$ aur $\tau$ return karta hai. `generate(x, levels, bank, kinds, want, w, eta, q, noise)` `(S, B)` shape ka $\tau$ array aur aakhri images return karta hai. `kinds` mein bank ki har picture ki class hai, `want` mein har image se maangi gayi class, aur `noise` ka shape `(S - 1, B, D)` hai; aakhri step mein `step` ko zeros do. Inputs ko mat badalna.
