Har starting stand ke liye wo sabse pehla minute batao jab saare marshals ko khabar mil jaaye.

- `n` stands, har ek par ek marshal, `n - 1` phone lines se tree bana.
- Minute `0` par khabar **ek** marshal ko. Stand `v` ke marshal ko khabar milne par:
  1. pehle `d_v` minute chart par likhta hai;
  2. phir padosiyon ko **ek baar me ek call**, kisi bhi order me. Har call `1` minute, khatam hone par doosre ko khabar.
- Batane wale ko wapas call nahi. Alag marshals ek saath call kar sakte hain.
- Jise kisi ko call nahi karni, uska chart likhna poora hona zaroori nahi.

**Har stand `s` ke liye batao: khabar `s` se shuru ho to sabko kam se kam kis minute tak mil sakti hai.**

Function `spreadTimes(d, u, v)` likho (Python aur C me: `spread_times`). `s = 1` se `n` ke `n` minutes lautaye.
