Fit kiye Gaussian mixtures mein se BIC se chuno, har model ke **free numbers** gin kar.

Har model mein `k` weights (jod 1) aur `d` numbers wale `n` shoppers ke liye `k` mean vectors hain. Covariances shape par nirbhar hain:

- `spherical`: har group ka ek variance, har direction mein same;
- `diag`: har group ke `d` numbers mein har ek ka apna variance, covariance nahi;
- `tied`: saare groups **ek** full covariance matrix baant-te hain;
- `full`: har group ka apna full covariance matrix.

Covariance matrix symmetric hai, aur jo number doosron se tay ho wo free nahi. $P$ free numbers aur fitted log-likelihood $L$ ke saath:

$$\text{BIC} = P \cdot \log(n) - 2 L$$

natural log ke saath. Sabse chhota BIC best. Tie mein kam free numbers wala model; tab bhi barabar ho to jo pehle aaye.

**`pick_model(n, d, shapes, ks, logliks)` likho.** `shapes` `m` words ki list hai, `ks` integer array aur `logliks` `m` lambai ka float array. **Best model ka index** (0 se), **$P$ values ka array aur BIC values ka array return karo**.
