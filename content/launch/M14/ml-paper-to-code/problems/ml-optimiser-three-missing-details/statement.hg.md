Tumhe ek **manghadant report** ka experiment dohrana hai: ye report humne isi problem ke liye likhi hai, ye koi asli paper nahi. Uska method section teen baatein khuli chhod deta hai, lekin ek run ke loss batata hai. Wo ek hi reading dhoondo jisse yahi loss aate hain, phir wo loss batao jo report ne nahi chhape.

### Setup

Parameters ek vector $x$ hain jismein $d$ numbers hain. Loss ye hai:

$$f(x) = \frac{1}{2} \sum_{i=1}^{d} a_i \cdot (x_i - b_i)^2$$

isliye number $i$ ka gradient $a_i \cdot (x_i - b_i)$ hai. Run diye gaye $x_0$ se shuru hota hai.

### Method

Manghadant report sirf itna kehti hai:

"Hum gradient aur uske square ke running average rakhte hain, dono shuru mein zero, rates $\beta_1$ aur $\beta_2$ ke saath. Har step $x$ ko learning rate $\eta$ guna pehla average, bata doosre ka root, jitna hilata hai. Chhota $\epsilon$ division ko safe rakhta hai, aur hum weight decay $\lambda$ lagate hain."

Symbols mein step $k = 1, 2, \dots$ har number ke liye ye karta hai, jahan $g$ purane $x$ par gradient hai:

$$m \leftarrow \beta_1 \cdot m + (1 - \beta_1) \cdot g \qquad v \leftarrow \beta_2 \cdot v + (1 - \beta_2) \cdot g^2$$

Report ye nahi batati ki har jodi mein se kaunsa tareeka use hua:

1. **Correction.** `corrected`: step mein $\hat{m} = m / (1 - \beta_1^k)$ aur $\hat{v} = v / (1 - \beta_2^k)$ lagte hain. `raw`: $\hat{m} = m$ aur $\hat{v} = v$ lagte hain. Rakhe hue $m$ aur $v$ isse kabhi nahi badalte.
2. **Epsilon.** `outside`: divisor $\sqrt{\hat{v}} + \epsilon$ hai. `inside`: divisor $\sqrt{\hat{v} + \epsilon}$ hai.
3. **Decay.** `coupled`: dono average se pehle $g$ mein $\lambda \cdot x$ judta hai, aur step $x \leftarrow x - \eta \cdot \hat{m} / \text{divisor}$ hai. `decoupled`: $g$ waisa hi rehta hai, aur step $x \leftarrow x - \eta \cdot \hat{m} / \text{divisor} - \eta \cdot \lambda \cdot x$ hai, jahan daayein taraf har jagah purana $x$ hai.

### Kya report hua hai

Kuch step numbers ke liye report us step ke **baad** ka $f(x)$ deti hai, 8 decimals tak round karke. Ye seedha $f$ hai, ismein decay ka koi hissa nahi.

Aath readings ko 0 se 7 tak number do: `raw` ke liye `4`, plus `inside` ke liye `2`, plus `decoupled` ke liye `1`. Kisi reading ka **gap** uske loss aur report kiye loss ke beech ka sabse bada absolute farq hai. Sahi reading ka gap `0.0000001` se kam hai; baaki har gap kam se kam `0.001` hai.

**Teen functions likho**, har ek agle mein kaam aata hai:

- `run(code, steps, lr, b1, b2, eps, wd, a, b, x0)` step 1 se `steps` tak ke loss aur aakhri `x` return karta hai.
- `gaps(at, losses, ...)` aathon gaps return karta hai, 0 se 7 ke kram mein.
- `reproduce_run(...)` gaps, sahi reading ka number, pooche gaye steps par uske loss, aur aakhri pooche gaye step ke baad uska `x` return karta hai.

Inputs ko mat badalna. Functions ke aas paas ka program cases padhta hai aur result print karta hai.
