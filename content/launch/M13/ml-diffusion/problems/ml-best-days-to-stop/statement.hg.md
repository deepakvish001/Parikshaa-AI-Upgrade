Saaf photos mein `D` pixel hain, ek doosre se azaad. Pixel `i` normal hai, mean 0 aur variance $v_i$. Photo $c$ din $0, 1, \ldots, T$ mein kharab hoti jaati hai. Din $t$ par har pixel

$$x_t = \sqrt{\bar\alpha_t}\, c + \sqrt{1 - \bar\alpha_t}\, e$$

hai, jahan $e$ normal hai, mean 0, variance 1. Shares hamesha ghatte hain, $1 > \bar\alpha_0 > \bar\alpha_1 > \ldots > \bar\alpha_T > 0$, isliye din 0 lagbhag saaf hai. Din ek chain banate hain: din $s$ se baad ke din $t$ tak jaana sirf $x_s$ aur naye noise par nirbhar hai.

Photo theek karne wala din `T` se din 0 tak **theek `K` jumps** mein wapas aata hai. Ek jump din $t$ se kisi bhi pehle ke din $s$ par jaata hai. Jise $c$ pata ho, wo $x_s$ ko har pixel ke liye is normal law se nikaalega:

$$\text{mean} = \frac{\sqrt{\bar\alpha_t / \bar\alpha_s}\,(1 - \bar\alpha_s)}{1 - \bar\alpha_t}\, x_t + \frac{\sqrt{\bar\alpha_s}\,(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}\, c$$

$$\text{variance} = \frac{(1 - \bar\alpha_s)(1 - \bar\alpha_t / \bar\alpha_s)}{1 - \bar\alpha_t}$$

Theek karne wale ko $c$ nahi pata. Wo yahi law leta hai, bas $c$ ki jagah $\mathbb{E}[c \mid x_t]$ rakhta hai, yaani un sab saaf photos ka average jo $x_t$ se mel khaati hain.

**Ek jump ki cost** pehle law (jise $c$ pata hai) se doosre law tak ka KL divergence hai, natural log ke saath, pixels par sum aur sab photos aur sab noise par average. Plan ki cost uske jumps ka sum hai. Photo ki log-likelihood ke bound ke baaki hisse har plan mein ek jaise hain, isliye sabse sasta plan hi `K` jumps wala sabse achha sampler hai.

**`best_stops(share, variances, K)` likho.** `share` ka shape `(T + 1,)` hai aur usmein $\bar\alpha_0, \ldots, \bar\alpha_T$ hain; `variances` ka shape `(D,)` hai. Sabse kam cost aur aise plan ke din return karo, jis kram mein wo aate hain: `K + 1` integers, pehla `T`, aakhri `0`, hamesha ghatte hue. Agar kai plans sabse saste hon, to unmein se **koi bhi** chalega.
