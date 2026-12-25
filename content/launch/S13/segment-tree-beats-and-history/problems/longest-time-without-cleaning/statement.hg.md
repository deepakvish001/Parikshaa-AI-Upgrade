Hyderabad ki ek metro line me ek line me `n` stations hain. Ek cleaning team platforms dhoti hai. Minute `0` par saare platforms abhi abhi dhule hain.

Har station ke liye office ek **record** rakhta hai: sabse lamba time, minutes me, jitna platform kabhi bina dhule raha hai. Station `i` ke liye minute `0` se pehle ke saalon ka record `d_i` hai, `0` se `9` tak ka ek digit.

`q` events hain, time ke order me:

- `1 t l r`: minute `t` par `l` se `r` tak ke saare stations ke platforms dhoye jaate hain.
- `2 t l r`: minute `t` par stations `l` se `r` ke baare me ek sawaal.

Minute `t` par kisi station ka record inme sabse bada hai:

- `d_i`,
- ek ke baad ek hone wali do dhulaiyon ke beech ka har gap (minute `0` ki dhulai pehli gini jaati hai),
- wo gap jo abhi chal raha hai: aakhri dhulai se minute `t` tak ka time.

Yaani sawaal poochte waqt koi record minute dar minute badh raha ho sakta hai, bina kisi event ke.

**Har sawaal ke liye minute `t` par stations `l` se `r` ke records ka jod batao.**

Function `drySpells(old, events)` likho (Python aur C me: `dry_spells`) jo jawab sawaalon ke order me lautaye.
