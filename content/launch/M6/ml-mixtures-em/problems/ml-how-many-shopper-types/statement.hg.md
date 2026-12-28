Ek mall ne apne `n` shoppers ko `d` numbers se bataya aur `k` Gaussian groups ke kai mixtures fit kiye. Zyada groups aur zyada khule shapes hamesha behtar fit hote hain, isliye har model ko apne **free numbers** ki keemat deni hai.

Har model mein `k` weights hain jinka sum 1 hai, aur `k` mean vectors. Covariances shape par tiki hain:

- `spherical`: har group ka ek variance, har disha mein wahi;
- `diag`: har group ka `d` numbers mein se har ek ke liye apna variance, aur koi covariance nahi;
- `tied`: saare groups **ek** hi full covariance matrix share karte hain;
- `full`: har group ki apni full covariance matrix.

Covariance matrix symmetric hoti hai. Jo number baaki numbers se tay ho jaaye wo free nahi hai. $P$ free numbers aur fit kiye model ki log-likelihood $L$ ke saath

$$\text{BIC} = P \cdot \log(n) - 2 L$$

natural log ke saath. Sabse chhota BIC sabse achha hai. Agar kai barabar hon, to kam free numbers wala model jeetta hai; agar wo bhi barabar hon, to jo pehle aata hai.

**`pick_model(n, d, shapes, ks, logliks)` likho.** `shapes` `m` words ki list hai, `ks` integer array aur `logliks` float array, length `m`. Sabse achhe model ka index (0 se), $P$ values ka array aur BIC values ka array return karo.
