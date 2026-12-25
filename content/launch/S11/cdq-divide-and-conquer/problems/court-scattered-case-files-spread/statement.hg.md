Court ke record room ki ek lambi shelf par `n` jagah hain, 1 se number ki hui. Har jagah par ek file hai, aur har file par ek **case number** likha hai. Ek case ki files aksar door-door hoti hain.

Shelf ke jagah `l` se `r` tak ke hisse ke liye kisi case ka **spread** hai: **us hisse ke andar** jin jagahon par uski files hain, unme aakhri jagah minus pehli jagah. Jis case ki wahan ek hi file ho uska spread 0 hai, aur jiski koi file na ho uska bhi.

Phir ek ke baad ek `q` entries hoti hain:

- `1 p c`: jagah `p` wali file ka case number `c` ho jaata hai (pehle galat likha tha). File apni jagah se nahi hilti.
- `2 l r`: `l` se `r` tak ke hisse ke liye **saare cases ke spread jodo**, abhi ke case numbers se.

**Kind 2 ki har entry ka jawab do.** Function `spreadTotals(cases, entries)` likho (Python aur C me: `spread_totals`) jo jawab kram se lautaye.
