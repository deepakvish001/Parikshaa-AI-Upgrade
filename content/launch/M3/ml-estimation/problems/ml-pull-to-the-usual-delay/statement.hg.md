Ek station par `g` trains hain, 0 se `g - 1` tak number wali. Har train ki ek **asli delay** hai jo kisi ko dikhti nahi. Record dekhne se pehle station master maanta hai ki asli delay $\theta$ `usual` ke aas paas bell curve ki tarah faili hai, jiska standard deviation `spread` hai:

$$\text{belief}(\theta) \propto \exp\left(-\frac{(\theta - \text{usual})^2}{2 \cdot \text{spread}^2}\right)$$

Register mein `n` readings hain. Kisi train ki reading $x$ uski asli delay aur galti ka jod hai; galti bell curve hai jiska standard deviation `noise` hai:

$$\text{fit}(x, \theta) \propto \exp\left(-\frac{(x - \theta)^2}{2 \cdot \text{noise}^2}\right)$$

Har train ki **believed delay** wo $\theta$ hai jo belief aur us train ki apni saari readings ke fit ke guna ko sabse bada kare. Uska **trust** ye hai ki us train ki har reading 1 minute badhe to believed delay kitne minute badhti hai.

**`believed_delays(train, delay, g, usual, spread, noise)` likho.** `train` 1-D integer array hai aur `delay` 1-D float array, dono ki length `n`: reading `i` train `train[i]` ki hai. Length `g` ke do float arrays return karo: believed delays aur trusts, train number ke kram mein. Jis train ki koi reading nahi, uske paas sirf station master ka belief hai: believed delay `usual` aur trust 0. Inputs ko mat badalna.
