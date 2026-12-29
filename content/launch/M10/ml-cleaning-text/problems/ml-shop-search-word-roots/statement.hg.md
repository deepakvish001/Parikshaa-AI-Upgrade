Words ko suffix rules se stem karo, taaki `kapde` aur `kapda` mil sakein, phir over-stemming aur under-stemming naapo.

**Word ki root.** Current word ke saath dohraao:

1. Word `table` mein ho to jawab `table[word]`; ruko.
2. Rule `(suffix, new)` **fit** hai agar word `suffix` par khatam ho aur usse pehle kam se kam `m` letters hon.
3. Koi fit na ho to word hi jawab.
4. Warna sabse lambe suffix wala fit rule lo, suffix ko `new` se badlo aur step 1 par jao.

`new` hamesha apne suffix se chhota hai (khaali ho sakta hai).

**Errors.** Har word ka group number hai (same matlab). Do jagahon ke saare pairs par:

- `over`: **alag** groups ke pairs jinki root **same**
- `under`: **same** group ke pairs jinki root **alag**

$$\text{over share} = \frac{\text{over}}{\text{pairs from different groups}} \qquad \text{under share} = \frac{\text{under}}{\text{pairs from the same group}}$$

Neeche koi pair na ho to share `0`.

**`root_quality(words, groups, table, rules, m)` likho.** `words` alag alag words hain, `groups` 1-D integer array, `table` dictionary, `rules` string pairs ki list. `(roots, over, over_share, under, under_share)` return karo, `roots` `words` ke order mein.
