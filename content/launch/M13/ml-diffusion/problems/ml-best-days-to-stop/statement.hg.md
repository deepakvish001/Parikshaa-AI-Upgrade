Diffusion sampler din `T` se din 0 tak **theek `K` jumps** mein lautta hai. Rukne ke din aise chuno ki total KL cost sabse kam ho.

Saaf photos mein `D` independent pixels hain; pixel `i` normal hai, mean 0, variance $v_i$. $0, 1, \ldots, T$ ke din $t$ par har pixel hai

$$x_t = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$$

jahan $c$ saaf pixel aur $e$ normal hai, mean 0, variance 1. Shares strictly girte hain, $1 > \bar\alpha_0 > \bar\alpha_1 > \ldots > \bar\alpha_T > 0$. Din ek Markov chain banate hain.

Jump din $t$ se kisi pehle din $s$ par jaata hai. $c$ pata ho to $x_s$ is normal law se draw hota hai:

$$\text{mean} = \frac{\sqrt{\bar\alpha_t / \bar\alpha_s}\,(1 - \bar\alpha_s)}{1 - \bar\alpha_t}\, x_t + \frac{\sqrt{\bar\alpha_s}\,(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}\, c$$

$$\text{variance} = \frac{(1 - \bar\alpha_s)(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}$$

Restorer yahi law use karta hai, bas $c$ ki jagah $\mathbb{E}[c \mid x_t]$. Jump ki **cost** pehle law se doosre ka KL divergence hai (natural log), pixels par jod aur saari photos aur noise par average. Plan ki cost uske jumps ka jod hai.

**`best_stops(share, variances, K)` likho.** `share`, shape `(T + 1,)`, mein $\bar\alpha_0, \ldots, \bar\alpha_T$ hain; `variances` ka shape `(D,)` hai.

**Sabse kam cost aur aise plan ke din visit ke order mein return karo**: `K + 1` integers, pehla `T`, aakhri `0`, strictly girte hue. Kai plans sabse saste hon to **koi bhi** chalega.
