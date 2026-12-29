Fixed number ke Gauss-Newton steps se tank model ke teen parameters fit karo.

Time $t$ par gauge ko ye dikhana chahiye:

$$m(t) = c + \left( \max(0,\ r - k t) \right)^2$$

($r$: shuru ki height ka root, $k$: root girne ki rate, $c$: gauge ki galti). Times $t_i$ par `n` readings $h_i$ se ye minimise karo:

$$S(r, k, c) = \sum_{i=1}^{n} \left( h_i - m(t_i) \right)^2$$

`start` se theek `steps` baar karo:

- Abhi ke $(r, k, c)$ par har $m(t_i)$ ko $r$, $k$, $c$ me uske linear roop se badlo.
- Wo teen badlav dhundo jo **in linear copies** ke squared misses sabse chhote karein.
- Teeno poore, saath jodo.

Jahan abhi tank khaali hai wahan $r$ aur $k$ dono ki slope 0.

**`fit_tank(t, h, start, steps)` likho.** `t`, `h` ki shape `(n,)`, times kisi bhi order me; `start` `(3,)` me $r$, $k$, $c$.

**Teen cheezein return karo:** final numbers `(3,)`, `steps + 1` values of $S$ (shuru me aur har step baad), aur khaali hone ka time $r / k$. Inputs ko mat badalna.

Har test me har step ka theek ek best badlav hai, aur final $r$, $k$ 0 se upar hain. Aas paas ka program cases padhta hai aur results print karta hai.
