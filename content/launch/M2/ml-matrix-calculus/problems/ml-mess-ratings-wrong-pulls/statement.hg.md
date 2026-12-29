`loss_and_pulls(X, M, U, V, lam)` ko theek karo taaki missing ratings ke saath loss aur gradients sahi aayein.

`n` students `m` dishes rate karte hain, sab nahi. `X[i, j]` rating hai; `M[i, j]` 1 hai jahan rate kiya. Jahan 0 hai wahan `X` me kachra hai. `U` `(n, k)`, `V` `(m, k)` hai, aur guess $U_i \cdot V_j$. $R$ rated cells ki ginti aur $\lambda$ = `lam`:

$$F = \frac{1}{R} \sum_{i,j} M_{ij} \left(U_i \cdot V_j - X_{ij}\right)^2 + \lambda \left( \sum_{i,a} U_{ia}^2 + \sum_{j,a} V_{ja}^2 \right)$$

Kuch rate na ho to pehla hissa 0.

Starter loss, `GU` aur `GV` lautata hai, par:

- kuch bhi rated ho to loss sahi;
- ek hi dish ho jise har student ne rate kiya, to dono gradients sahi;
- do ya zyada students aur dishes, sab rated, to `GU` sahi aur `GV` galat;
- ek bhi cell unrated ho to dono gradients galat;
- kuch bhi rated na ho to `nan` print karta hai.

**`loss_and_pulls(X, M, U, V, lam)` theek karo.** **$F$, shape `(n, k)` wala $\partial F / \partial U$ aur shape `(m, k)` wala $\partial F / \partial V$ return karo.** Ek se zyada galti ho sakti hai. Inputs ko mat badalna.
