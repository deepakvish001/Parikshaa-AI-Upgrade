Customer `kapde` dhoondhta hai, par dukaan ki list mein `kapda` likha hai. Search ko dono ko ek hi **root** tak kaatna chahiye. Kam kaato to wo nahi milte; zyada kaato to ajnabi mil jaate hain. Hum cutter banayenge aur phir dono galtiyan naapenge.

**Word ka root.** Abhi ke word ke saath ye steps dohrao:

1. Agar word `table` mein hai, to jawab `table[word]` hai. Ruko; jawab ko dobara nahi dekha jaata.
2. Rules `(suffix, new)` dekho. Rule tab **fit** hota hai jab word `suffix` par khatam ho aur us suffix se pehle kam se kam `m` letters hon.
3. Koi rule fit na ho, to word khud jawab hai. Ruko.
4. Fit hone wale rules mein sabse lambe suffix wala lo. Suffix ki jagah `new` rakho aur step 1 par wapas jao.

`new` hamesha apne suffix se chhota hota hai aur khaali bhi ho sakta hai, isliye steps khatam ho jaate hain.

**Do galtiyan.** Har word ka ek group number bhi hai, jo kisi insaan ne diya: ek group ke words ka matlab ek hi hai. List ki do alag jagahon ke saare pairs dekho.

- `over`: **alag** groups ke pairs jinhe **ek hi** root mila
- `under`: **ek hi** group ke pairs jinhe **alag** root mile

$$\text{over share} = \frac{\text{over}}{\text{pairs from different groups}} \qquad \text{under share} = \frac{\text{under}}{\text{pairs from the same group}}$$

Line ke neeche aisa koi pair na ho to share `0` hai.

**`root_quality(words, groups, table, rules, m)` likho.** `words` alag alag words ki list hai, `groups` 1-D integer array, `table` ek dictionary aur `rules` strings ke pairs ki list. `(roots, over, over_share, under, under_share)` return karo, `roots` usi order mein jisme `words` hain.
