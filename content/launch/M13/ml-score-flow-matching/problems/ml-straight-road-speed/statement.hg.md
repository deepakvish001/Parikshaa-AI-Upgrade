Block printing ki dukaan mein rang ki har boond table par kisi random jagah se shuru hoti hai aur use pattern ke ek point par pahunchna hai. Pattern mein `m` points $p_1, \ldots, p_m$ hain, $d$ dimensions mein; point $j$ apne count $q_j$ ke anupaat mein chuna jaata hai. Shuruaat $x_0$ ek Gaussian se aati hai jiska centre 0 aur har disha mein variance 1 hai, aur point se alag chuni jaati hai.

Boond apni shuruaat $x_0$ se apne point $p$ tak **seedhe raaste par ek jaisi speed se** jaati hai. Time $\tau$ par, jo 0 se 1 tak hai, wo yahan hoti hai:

$$x = (1 - \tau) x_0 + \tau p$$

aur uski velocity $x$ ka badlaav per unit time hai. Ek seedha model sirf jagah aur time se velocity ka andaaza lagata hai:

$$u(x, \tau) = A x + \tau b + c$$

jahan $A$ matrix hai aur $b$, $c$ vectors. $n$ boondon ka loss $\|u - v\|^2$ ka boondon par average hai, jahan $v$ boond ki asli velocity hai aur square saare $d$ numbers ko jodta hai.

Raaste ek doosre ko kaatte hain, isliye ek hi jagah aur time par boondein alag taraf ja sakti hain. Wahan sabse achha jawab un saari boondon ki **average velocity** hai jo time $\tau$ par $x$ par ho sakti hain, har shuruaat aur pattern ke har point ko gin kar.

**`road_speed(X0, P, q, pick, tau, A, b, c)` likho.** `X0` ka shape `(n, d)`, `P` ka `(m, d)`, `q` ka `(m,)`, `pick` aur `tau` ka `(n,)` hai: boond `i` `P[pick[i]]` par jaati hai, ginti 0 se. `A` ka shape `(d, d)`, `b` aur `c` ka `(d,)` hai. Teen cheezein return karo:

- loss, ek number;
- uska `A` ke hisaab se gradient, shape `(d, d)`, jisme `[r, k]` wali value `A[r, k]` ki hai;
- har boond ki apni jagah aur time par average velocity, shape `(n, d)`.

Kuch boondein bahut door se shuru hoti hain. Inputs ko mat badalna.
