Ek chitthi `L` desks (transformer ke blocks) se guzarti hai. Har desk har shabd ki row mein `d` numbers ki ek row **jodti** hai, aur aakhri desk ke baad hi row jawab banti hai. Par jawab asal mein kis desk par tay hua? Hum machine kholte hain aur use pehle hi padh lete hain.

`R` ka shape `(L + 1, n, d)` hai. `R[0, i]` jagah `i` ki pehli desk se pehle wali row hai, aur `R[j, i]` desk `j` ke baad wali. Aisi kisi bhi row `x` ko aise padh sakte hain jaise wahi aakhri ho:

$$\text{read}(x) = \left(g \odot \frac{x - \text{mean}(x)}{s(x)} + b\right) U^\top, \qquad s(x) = \sqrt{\text{var}(x) + 10^{-5}}$$

Ye model ka apna aakhri norm hai, gain `g` aur shift `b` ke saath (variance `d` se divide hota hai), aur uski output table `U`, shape `(V, d)`. Result mein `V` jawabon mein se har ek ka ek score hai. Row se padha gaya jawab wo hai jiska score sabse bada ho; scores barabar hon to chhota number.

Har jagah ke liye teen cheezein batao:

1. **Faisle ki desk**: sabse chhota `j` jiske liye `R[j], R[j + 1], ..., R[L]` se padhe gaye saare jawab final jawab hon, yaani wo jo `R[L]` se padha gaya. Jo jawab pehle sahi tha aur phir badal gaya, wo abhi nahi gina jaata.
2. **Curve**: `j = 0..L` ke liye, `read(R[j])` ke softmax mein final jawab ka chance.
3. **Hisse**: `A` final jawab hai aur `B` doosra, yaani aakhri padhai mein baaki sab mein sabse achha (barabar hon to chhota number). Gap yaani `A` ka final score minus `B` ka. Ise `L + 2` hisson mein baanto jinka jod theek gap ho: `R[0]` kya deta hai, har desk ki jodi hui row kya deti hai, aur ant mein shift `b` kya deta hai. Iske liye scale ko **jama hua** rakho: har hissa ek hi number se divide hota hai, final row `R[L, i]` ke $s(x)$ se.

**`when_decided(R, g, b, U)` likho.** Desks ka whole-number array, shape `(n,)`, curves shape `(n, L + 1)` aur hisse shape `(n, L + 2)` return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
