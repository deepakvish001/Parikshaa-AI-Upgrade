**Har sawaal ke liye minute `t` par stations `l` se `r` ke records ka sum batao.** `n` stations ek line me hain. Minute `0` par saare platforms abhi dhule hain. Station `i` ka purana record `d_i` hai, `0` se `9` ka ek digit.

`q` events time order me:

- `1 t l r`: minute `t` par platforms `l` se `r` dhulte hain.
- `2 t l r`: minute `t` par sawaal.

Minute `t` par record inme sabse bada:

- `d_i`;
- lagaataar do dhulaiyon ke beech ka har gap (minute `0` wali bhi gini jaati hai);
- chal raha gap, aakhri dhulai se `t` tak.

Yaani record bina event ke badh sakta hai.

`drySpells(old, events)` likho (Python aur C me: `dry_spells`) jo order me jawab lautaye.
