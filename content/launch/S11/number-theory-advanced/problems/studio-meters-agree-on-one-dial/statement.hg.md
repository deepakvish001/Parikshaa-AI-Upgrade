Ek radio studio me ek secret dial hai, jo ek poore number `x` par set hai, `1 ≤ x < p`, jahan `p` **prime** hai. Studio me `n` meters hain. Meter `i` ka apna number `k[i]` hai aur wo `x^k[i]` ko `p` se bhaag dene par remainder dikhata hai.

Kal raat kisi ne har meter ki reading `v[i]` likh li, par dial nahi likha. Kuch readings galat copy hui ho sakti hain.

**Wo sabse chhoti dial setting `x` batao jis par har meter apni likhi hui reading dikhaye. Aisi koi setting na ho to jawab `-1` hai.**

Function `smallestDial(p, meters)` likho (Python aur C me: `smallest_dial`), jahan `meters` ki har entry ek pair `(k, v)` hai.
