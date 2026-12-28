Ek photo shop purani photos ko `T` dinon ke liye trained noise model se theek karti hai. Har din par model se poochna dheema hai, aur customer intezaar kar raha hai. Isliye hum use sirf `K` dinon par poochte hain aur baaki par se kood jaate hain.

**Din.** Stops ye hain

$$d_j = \left\lceil \frac{j \cdot T}{K} \right\rceil, \quad j = K, K-1, \ldots, 1$$

($\lceil \cdot \rceil$ whole number tak upar round karta hai). Yaani pehla stop day `T` hai. Aakhri stop $d_1$ ke baad saaf photo aati hai, jo day 0 hai.

**Ek chhalaang.** Day $t$ ke baad photo ki strength ka bacha share $s_t$ hai, aur $s_0 = 1$. Chhalaang day $a$ se pehle ke kisi day $b$ par jaati hai, day $a$ ki photos $x$ ke saath:

- Model noise ka andaaza lagata hai, $e = \text{guess}(x, a)$. Agar andaaza sahi hai to saaf photo ye hai

$$g = \frac{x - \sqrt{1 - s_a} \cdot e}{\sqrt{s_a}}$$

- Har photo ka apna knob $\eta$ hai, 0 se 1 tak, jo kehta hai ki uske noise ka kitna hissa naya banega. Naye hisse ka failaav ye hai

$$\sigma = \eta \cdot \sqrt{\frac{1 - s_b}{1 - s_a}} \cdot \sqrt{1 - \frac{s_a}{s_b}}$$

- Day $b$ ki photo teen hisson se banti hai: $\sqrt{s_b}$ guna clean guess, **purane noise guess** $e$ **ka koi multiple**, aur $\sigma$ guna naya noise $z$. Purane aur naye noise ka milakar variance theek $1 - s_b$ hona chahiye, jaisa day $b$ ki har photo mein hota hai. Dono independent hain, aur $e$ aur $z$ dono variance 1 ka noise maane jaate hain. Wo multiple nikaalo; wo negative nahi hai.

Yahan clean guess ko clip nahi karte. Model starter mein taiyaar hai: `guess_noise(x, day, T, A, c)` return karta hai `x @ A + day / T * c`, jahan `day` photo ka asli din hai.

**`few_steps(x, A, c, share, K, eta, noise)` likho.** `x` ki shape `(N, D)` hai, day `T` ki photos. `A` ki shape `(D, D)` hai, `c` ki `(D,)`. `share` ki shape `(T,)` hai, aur `share[0]` day 1 ka hai. `eta` ki shape `(N,)` hai. `noise` ki shape `(K, N, D)` hai: `noise[0]` pehli chhalaang ka naya noise hai, `noise[1]` doosri ka, aur aise hi aage. Saaf photos return karo, shape `(N, D)`. Inputs ko mat badalna.
