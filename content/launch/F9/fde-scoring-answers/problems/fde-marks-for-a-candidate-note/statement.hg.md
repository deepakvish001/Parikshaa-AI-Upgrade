AI ke likhe ek note ke marks se percent mein ek score banao, weighted rubric ke saath.

Ek recruitment desk ka AI clients ke liye candidates ke notes likhta hai. Desk ke head har line mark karte hain, aur umar likhne jaise faults ke points kaatte hain.

**`note_score(rubric, marks, faults)` likho.** `rubric` ek dict hai jisme:

- `lines`: dicts jinme `id`, `weight` (1 ya zyada), `out_of` (sabse bada mark) aur `must` (`True` ya `False`) hain.
- `faults`: fault ke naam se un points tak ka dict jo wo kaatta hai.
- `cap`: kisi `must` line mein fail hone wale note ka sabse bada score.

`marks` line ki id ke liye 0 se `out_of` tak poora number deta hai, ya `"na"`: sawaal is candidate par lagta hi nahi. `faults` is note ke faults ki list hai.

1. Kisi line ka mark na ho (id `marks` mein nahi, ya mark `None`), to `{"score": None, "unmarked": [ids]}` return karo, aisi saari ids `lines` ke kram mein. `0` bhi ek mark hai.
2. `"na"` wali lines aur unke weights chhod do. Koi line na bache to score `None` aur khaali `unmarked` return karo.
3. Bachi hui har line apne weight ka `mark / out_of` hissa kamaati hai. Score bache hue weight mein se kamaaya hua weight hai, percent mein.
4. Har fault ke points kaato. Fault **ek baar** ginta hai, chahe list mein do baar ho.
5. Kisi `must` line ka mark `0` ho, to score zyada se zyada `cap` hai.
6. Score `0` se neeche kabhi nahi jaata. Ab jaakar poore number mein round karo; aadha upar jaata hai.

**`{"score": …, "unmarked": []}` return karo.**
