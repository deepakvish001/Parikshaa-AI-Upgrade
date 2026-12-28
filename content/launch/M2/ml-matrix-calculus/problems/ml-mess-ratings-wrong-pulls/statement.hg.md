Ek hostel mess mein `n` students `m` dishes ko rate karte hain, par koi bhi saari dishes rate nahi karta. `X[i, j]` rating hai aur `M[i, j]` wahan 1 hai jahan student $i$ ne dish $j$ ko rate kiya. Jahan `M[i, j]` 0 hai, wahan `X` ka number kachra hai aur uska koi matlab nahi.

Har student ko `k` numbers milte hain, `U` ki ek row, shape `(n, k)`, aur har dish ko `k` numbers, `V` ki ek row, shape `(m, k)`. Rating ka andaza $U_i \cdot V_j$ hai. $R$ rate kiye hue cells ki ginti aur $\lambda$ penalty `lam` ho, to loss hai

$$F = \frac{1}{R} \sum_{i,j} M_{ij} \left(U_i \cdot V_j - X_{ij}\right)^2 + \lambda \left( \sum_{i,a} U_{ia}^2 + \sum_{j,a} V_{ja}^2 \right)$$

Agar kuch bhi rate nahi hua, to pehla hissa 0 hai.

Starter mein ek program hai jo loss aur uske slopes return karta hai, `U` ke liye `GU` aur `V` ke liye `GV`. Kuch rate hua ho to wo bina error ke chalta hai, par usse training kahin nahi pahunchti. Team ne uske slopes ko haath ki jaanch se milaya (ek number thoda hilao aur loss dekho):

- loss khud sahi hai jab bhi kuch rate hua ho;
- ek dish ho jise har student ne rate kiya, to dono slopes sahi hain;
- do ya zyada students aur do ya zyada dishes hon, sab rated, to `GU` sahi hai aur `GV` galat;
- jaise hi ek cell rate nahi hua, dono slopes galat ho jaate hain;
- jab kuch bhi rate nahi hua, program `nan` print karta hai.

**`loss_and_pulls(X, M, U, V, lam)` ko theek karo** taaki wo teen cheezein return kare: number $F$, array $\partial F / \partial U$, shape `(n, k)`, aur array $\partial F / \partial V$, shape `(m, k)`. Galtiyan ek se zyada ho sakti hain. Inputs ko mat badalna.
