Transformer ki beech wali rows ko aakhri maan kar padho (logit lens), aur dhoondo ki har answer kis layer (desk) par tay hua.

Ek letter `L` desks se guzarta hai. Har desk har word ki row me `d` numbers ki row **jodta** hai, aur sirf aakhri desk ke baad row answer banti hai. `R` ki shape `(L + 1, n, d)` hai. `R[0, i]` pehle desk se pehle jagah `i` ki row hai, aur `R[j, i]` desk `j` ke baad ki. Aisi kisi bhi row `x` ko aakhri maan kar padh sakte ho:

$$\text{read}(x) = \left(g \odot \frac{x - \text{mean}(x)}{s(x)} + b\right) U^\top, \qquad s(x) = \sqrt{\text{var}(x) + 10^{-5}}$$

Ye model ka apna aakhri norm hai, gain `g` aur shift `b` ke saath (variance `d` se bhaag), aur uski `(V, d)` shape ki output table `U`. Result me `V` answers me se har ek ka score hai. Row se padha answer sabse bade score wala hai; barabar hon to chhota number.

Har jagah ke liye teen cheezein batao:

1. **Faisle wala desk**: sabse chhota `j` jiske liye `R[j], R[j + 1], ..., R[L]` se padhe saare answers final answer hon, yaani `R[L]` se padha wala. Jo answer pehle sahi tha aur phir badla, wo abhi nahi ginta.
2. **Curve**: `j = 0..L` ke liye `read(R[j])` ke softmax me final answer ki chance.
3. **Shares**: `A` final answer aur `B` doosra, aakhri reading me baaki sab me best (barabar ho to chhota number). Gap `A` ka final score minus `B` ka hai. Ise `L + 2` hisson me baanto jinka jod theek gap ho: `R[0]` kya deta hai, har desk ki jodi row kya deti hai, aur aakhir me shift `b` kya deta hai. Iske liye scale **frozen** rakho: har hissa ek hi number se bhaag, final row `R[L, i]` ka $s(x)$.

**`when_decided(R, g, b, U)` likho.** Desks `(n,)` shape ke whole-number array me, curves `(n, L + 1)` aur shares `(n, L + 2)` shape me return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
