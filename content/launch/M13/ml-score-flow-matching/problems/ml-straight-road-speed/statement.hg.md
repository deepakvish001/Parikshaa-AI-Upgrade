Seedhe raaston wale flow matching model ka loss, `A` se gradient, aur best mumkin velocity nikaalo.

**`road_speed(X0, P, q, pick, tau, A, b, c)` likho.** `X0` `(n, d)`: starts; `P` `(m, d)`: pattern points; `q` `(m,)`: counts; `pick`, `tau` `(n,)`: drop `i` `P[pick[i]]` (0 se) jaata hai. `A` `(d, d)`, `b`, `c` `(d,)`.

Drop start $x_0$ se point $p$ tak seedha, ek si speed se jaata hai; time $\tau$ (0 se 1) par wo yahan hai:

$$x = (1 - \tau) x_0 + \tau p$$

aur uski velocity $v$ har unit time mein $x$ ka badlaav hai. Model andaza lagata hai

$$u(x, \tau) = A x + \tau b + c$$

Loss drops par $\|u - v\|^2$ (saare `d` ka jod) ka mean hai.

Saare starts aur points par: starts $x_0$ standard Gaussian hain (centre 0, har disha variance 1), aur point $j$ $q_j$ ke anupaat mein, independently, chuna jaata hai. $(x, \tau)$ par **best velocity** un saare drops ki average velocity hai jo wahan ho sakte hain.

**Teen cheezein return karo:**

- loss;
- `A` se uska gradient `(d, d)`, entry `[r, k]` `A[r, k]` ki;
- har drop ki apni jagah aur time par average velocity `(n, d)`.

Kuch starts bahut door hain. Inputs ko mat badalna.
