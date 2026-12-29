Ek crop advice line ne apna test set April mein banaya. September mein helper ko 91 percent milte hain, phir bhi ek agronomist ko set mein ek "sahi" jawab milta hai jismein wo spray hai jo July mein wapas le liya gaya. Set helper ke number isliye kaat raha hai ki wo up to date hai. Aur baarish ke baad koi wo nahi poochhta jo April mein poochhte the.

**`look_over(golden, notes, calls, today)` likho.** Saari dates `"2026-07-01"` jaise text hain.

- `golden`: test ke sawaal, har ek mein `id`, `kind`, `checked`, yaani jis din agronomist ne aakhri baar jawab pakka kiya, aur `notes`, yaani un advice notes ki ids jin par jawab tika hai (kam se kam ek).
- `notes`: notes ke saath kya hua, din ke kram mein: `{"note": ..., "on": ..., "what": ...}`, jahan `what` `"changed"` ya `"withdrawn"` hai. Jo withdrawn note baad mein changed ho wo phir laagu hai. Jis entry ka din `today` ke **baad** hai wo sirf ghoshna hai: use chhod do.
- `calls`: ek kind se pichhle 60 dino ki asli calls ki ginti ka dict, har ek kam se kam 1.

Har sawaal ko pehle fit hone wale group mein daalo:

1. **retire**: uska koi note `today` ke hisaab se withdrawn hai, yaani `today` tak us note ki aakhri entry `"withdrawn"` kehti hai.
2. **recheck**: uske kisi note ki `today` tak ki koi entry `checked` **ke hi din** ya uske baad ki hai.
3. Warna sawaal **achha** hai.

Phir achhe sawaalon ko asli istemaal se milao. `calls` ka koi kind **thin** hai jab achhe sawaalon mein uska hissa calls mein uske hisse ke **aadhe se kam** ho. Jab koi sawaal achha na ho to `calls` ka har kind thin hai.

Ek dict lautao jismein `retire` aur `recheck` hon, ids `golden` ke kram mein, aur `thin`, yaani kinds alphabetical order mein.
