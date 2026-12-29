Dekho ki test set ke kaunse sawaal purane pad gaye hain, aur kis kind ke sawaal usmein bahut kam hain.

Crop advice line ne apna test set April mein banaya. Uske ek "sahi" jawab mein wo spray hai jo July mein wapas le liya gaya, aur baarish ke baad kisaan kuch aur poochhte hain.

**`look_over(golden, notes, calls, today)` likho.** Saari dates `"2026-07-01"` jaise text hain.

- `golden`: test ke sawaal, har ek mein `id`, `kind`, `checked` (jis din jawab aakhri baar pakka kiya gaya) aur `notes` (un advice notes ki ids jin par jawab tika hai, kam se kam ek).
- `notes`: notes ke saath kya hua, din ke kram mein: `{"note": ..., "on": ..., "what": ...}`, jahan `what` `"changed"` ya `"withdrawn"` hai. Jo withdrawn note baad mein changed ho wo phir laagu hai. Jis entry ka din `today` ke **baad** hai use chhod do.
- `calls`: ek kind se pichhle 60 dino ki uski asli calls ki ginti ka dict, har ek kam se kam 1.

Har sawaal ko pehle fit hone wale group mein daalo:

1. **retire**: uske kisi note ki `today` tak ki aakhri entry `"withdrawn"` kehti hai.
2. **recheck**: uske kisi note ki `today` tak ki koi entry `checked` **ke hi din** ya uske baad ki hai.
3. Warna sawaal **achha** hai.

`calls` ka koi kind **thin** hai jab achhe sawaalon mein uska hissa calls mein uske hisse ke **aadhe se kam** ho. Jab koi sawaal achha na ho to `calls` ka har kind thin hai.

Ek dict **return karo** jismein `retire` aur `recheck` hon, ids `golden` ke kram mein, aur `thin`, yaani kinds alphabetical order mein.
