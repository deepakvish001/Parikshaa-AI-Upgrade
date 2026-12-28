Saaf photos $d$ numbers ki rows hain, ek Gaussian se jiska mean $\mu$ aur covariance $S$ hai. $S$ symmetric hai aur uski koi eigenvalue negative nahi, par wo singular ho sakta hai. $\sigma$ level ki syaahi har number mein $\sigma^2$ variance ka alag Gaussian noise jodti hai. $p_\sigma$ level $\sigma$ par photos ki density hai. Jab syaahi saaf hoti hai, photo $x$ is raaste par behti hai

$$\frac{dx}{d\sigma} = -\sigma \, \nabla_x \log p_\sigma(x)$$

Is bahaav par level $\sigma$ ke point $x$ se ek chhote level $\epsilon > 0$ tak chalo. Jahan ye pahunchta hai wo $x$ ka **ghar** $f(x, \sigma)$ hai. Ek bahaav line ke saare points ka ghar ek hi hai.

Tumhe levels $\sigma_1 > \sigma_2 > \dots > \sigma_m > \epsilon$ aur level $\sigma_1$ par `n` shuruaati photos `X` milte hain. Teen cheezein nikaalo.

1. **`home`**: `X` ki har row $x$ ke liye $f(x, \sigma_1)$.
2. **`final`**: baar baar chhalaang lagane ka result. $y = f(x, \sigma_1)$ se shuru karo. Phir $i = 2, \dots, m$ ke liye: $y$ mein taaza noise jodo taaki uska level $\epsilon$ se badh kar theek $\sigma_i$ ho jaaye, aur $y$ ko mile hue point ka ghar bana do. Taaza noise diye gaye unit noise $z_i$ ka koi guna hai. Alag alag noise ke variances jud jaate hain.
3. **`worst`**: ek sasta network ghar ka andaaza lagata hai. Starter use `guess(x, sigma, eps, a, W, b)` ke roop mein deta hai; ye `(n, d)` shape ka `x` aur ek level `sigma` leta hai, aur `(n, d)` shape lautata hai. Number `a`, matrix `W` aur vector `b` network ke apne hain. Har shuruaat ki exact bahaav line lo, levels $\sigma_1, \dots, \sigma_m$ aur $\epsilon$ par. Ek line par saare `m + 1` andaaze barabar hone chahiye. Ek hi line ke **kinhi bhi do** andaazon ke beech ki sabse badi Euclidean doori return karo, saari shuruaaton par.

**`jump_home(mu, S, eps, levels, X, noise, a, W, b)` likho.** `levels` ka shape `(m,)` hai, `X` ka `(n, d)`, `noise` ka `(m - 1, n, d)`, aur `noise[0]` hi $z_2$ hai. `home` aur `final` return karo, dono ka shape `(n, d)`, aur number `worst`.

Jawab exact hona chahiye: chhote kadmon mein chala hua bahaav kaafi paas nahi pahunchta. Inputs ko mat badalna.
