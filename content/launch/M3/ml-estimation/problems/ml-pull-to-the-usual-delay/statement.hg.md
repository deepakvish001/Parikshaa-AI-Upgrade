Har train ke liye normal prior wala MAP delay aur data par uski sensitivity lautao.

`g` trains hain, 0 se `g - 1` tak. True delay $\theta$ ka prior:

$$\text{belief}(\theta) \propto \exp\left(-\frac{(\theta - \text{usual})^2}{2 \cdot \text{spread}^2}\right)$$

Train ki reading $x$ ke liye

$$\text{fit}(x, \theta) \propto \exp\left(-\frac{(x - \theta)^2}{2 \cdot \text{noise}^2}\right)$$

**Believed delay** wo $\theta$ hai jo belief guna us train ki saari readings ke fits sabse bada kare. **Trust** batata hai ki us train ki har reading 1 badhe to believed delay kitne minute badhta hai.

**`believed_delays(train, delay, g, usual, spread, noise)` likho.** `train` (integers) aur `delay` (floats) lambai `n` ke 1-D arrays: reading `i` train `train[i]` ki hai.

**Lambai `g` ke do float arrays return karo:** believed delays aur trusts, train number ke order me. Bina reading wali train: delay `usual`, trust 0. Inputs ko mat badalna.
