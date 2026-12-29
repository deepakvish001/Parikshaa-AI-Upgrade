Flat lid ke neeche rejection sampling chalao aur kept points, acceptance rate aur area estimate lautao.

$[a, b]$ par weight curve ek polynomial hai jo wahan kabhi negative nahi (area 1 hona zaroori nahi):

$$w(x) = c_0 + c_1 x + c_2 x^2 + \dots$$

Flat lid ki height $L$ hai. Har spin 0 se 1 tak ke $u$, $v$ leti hai:

$$x = a + (b - a) \cdot u, \qquad h = L \cdot v$$

$h < w(x)$ ho to spin **kept**.

**`keep_spins(coef, a, b, lid, u, v)` likho.** `coef` 1-D array hai, $c_0$ pehle; `u`, `v` lambai $n$ ke 1-D arrays.

**Teen cheezein return karo:**

- `kept`: kept jagahein $x$, spin order me;
- `rate`: kept bata $n$;
- `total`: curve ke neeche ka area, $L \cdot (b - a)$ guna `rate` se estimate.

**Kisi bhi** spin ki jagah par, kept ho ya na, $w(x) > L$ ho to `None` return karo. Inputs ko mat badalna. Aas paas ka program cases padhta hai aur results print karta hai.
