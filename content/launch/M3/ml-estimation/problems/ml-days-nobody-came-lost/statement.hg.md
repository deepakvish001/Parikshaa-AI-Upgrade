Ek gaon ki clinic apne register mein har us din ki ek line likhti hai jis din kam se kam ek patient aaya: us din ke patients ki ginti. Jis din koi nahi aaya, kisi ne kuch nahi likha, aur aise din kitne the ye pata nahi.

Saare dinon par, likhe hue ya nahi, patients ki ginti $K$ ek Poisson model maanti hai jiska rate $\lambda > 0$ hai:

$$P(K = k) = \frac{\lambda^k e^{-\lambda}}{k!}, \qquad k = 0, 1, 2, \dots$$

Din ek doosre se alag hain. Isliye likhi hui line $K$ ka ek draw hai un dinon mein se jinme kam se kam ek patient tha. $L(\lambda)$ poore register ki probability ka natural log hai, ye maan kar ki uske har din kam se kam ek patient aaya.

**`rate_from_open_days(counts)` likho.** `counts` 1-D integer array hai jisme `n` likhe hue numbers hain, sab kam se kam 1. Teen numbers return karo:

1. $\hat{\lambda}$, wo rate jiske liye $L$ sabse bada hai;
2. uska standard error, is se ki $L$ wahan kitna tez mudta hai: $1 / \sqrt{-L''(\hat{\lambda})}$;
3. us rate par kisi din ke khaali hone ki probability.

Har count 1 ho to koi positive rate sabse achha nahi: $\lambda$ 0 ki taraf jaate hue $L$ badhta rehta hai. Tab 0, 0 aur 1 return karo. Inputs ko mat badalna.
