Ek food app ne random draw se kuch customers ko naya page diya. Ab wo compare karti hai ki unhone is mahine kitna kharch kiya. Customers ek doosre se bahut alag hain, isliye result noisy hai. Par app ko har customer ke baare mein draw se **pehle** ke `K` numbers bhi pata hain, jaise pichhle mahine ka kharch. Naya page unhe badal nahi sakta tha.

Maan lo $y$ is mahine ka kharch hai aur $x_1, \dots, x_K$ purane numbers. Customer ki **calmed** value ye hai:

$$c = y - \theta_1 (x_1 - \bar{x}_1) - \dots - \theta_K (x_K - \bar{x}_K)$$

jahan $\bar{x}_k$, **saare** customers par $x_k$ ka mean hai. Weights $\theta$ dono groups ke liye wahi hain. Wo aise chune jaate hain ki calmed values **apne group** ke mean ke jitna ho sake utna paas hon: in dooriyon ke squares ka sum, saare customers par, sabse chhota ho. Jo purana number kisi bhi group ke andar nahi badalta, uska weight 0 hai.

**`calmer_gap(before, now, new_page)` likho.** `before` ka shape `(n, K)` hai, `now` ka shape `(n,)`, aur `new_page` mein 0 aur 1 hain, shape `(n,)`. Teen numbers return karo:

1. **gap**: naye page walon ke $c$ ka mean minus purane page walon ke $c$ ka mean,
2. uska **standard error** $\sqrt{\frac{s_{new}^2}{n_{new}} + \frac{s_{old}^2}{n_{old}}}$, jahan $s^2$ group ke andar $c$ ka sample variance hai, denominator mein $n - 1$ ke saath,
3. **cut**: 1 minus is standard error ka square divided by us standard error ka square jo khud $y$ deta hai. Agar khud $y$ se 0 aaye, to cut 0 hai.

Inputs ko mat badalna.
