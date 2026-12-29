$\det A$ ka sign aur uske size ka natural log lautao.

Do arrows $(a, b)$ aur $(c, d)$ ka **signed area** hai

$$\det \begin{pmatrix} a & b \\ c & d \end{pmatrix} = a d - b c$$

Pehle se doosre arrow tak left turn ho to positive, right turn ho to negative, dono ek line par hon to 0. `n` numbers wale `n` arrows se isi tarah signed volume milta hai:

- numbers sirf diagonal par aur upar hon to ye diagonal ka product hai;
- do rows ki jagah badlo to sign palat jaata hai;
- ek row ka multiple doosri se ghatao to kuch nahi badalta.

Bade `n` par ye number float me nahi aata.

**`patch_size(A)` likho.** `A` `n × n` float array hai, har row ek arrow.

**Do numbers return karo: sign (`1`, `-1` ya `0`) aur $\ln |\det A|$.** Chapte patch, jiska volume 0, yaani kuch nahi, ke liye `0` aur `0.0` return karo. Ready NumPy calls allowed hain, par chapte patch tumhari hi zimmedari hain. Input ko mat badalna.

Rounding se asli 0 `1e-15` jaisa ban sakta hai. Isliye jis number se divide karne wale ho, uska size `A` ke sabse bade size ke $10^{-9}$ guna tak ho to use 0 maano. Hamesha sabse bade available number se divide karo to koi test is line ke paas nahi aata.
