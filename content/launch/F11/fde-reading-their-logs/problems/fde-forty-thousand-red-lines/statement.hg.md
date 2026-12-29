Ek stock broker tumhe ek subah ki error lines bhejta hai: chaalis hazaar. "Sab kuch toota hua hai," mail kehti hai. Tum chaalis hazaar lines nahi padhte. Tum pehle poochhte ho ki **alag-alag** errors kitne hain.

Ye do lines ek hi error hain, bas numbers aur naam alag hain:

`order 5521 of "Asha Rao" refused: price 1,820.50 too high`
`order 77 of "K. Iyer 2" refused: price 96 too high`

**`group_errors(lines, top)` likho.** `lines` mein time ke kram se dicts hain `{"at": "09:15:02", "text": "..."}`. Text ka **pattern** aise banta hai:

1. Double quotes ke andar ka har hissa, quotes samet, `"*"` ban jaata hai, andar kuch bhi ho. Quotes hamesha jodi mein aate hain.
2. Baaki text mein har number `#` ban jaata hai. Number digits ki ek lagataar kataar hai; jis `.` ya `,` ke dono taraf digit ho, wo usi ka hissa hai. Isliye `1,820.50` ek number hai aur `10.4.0.7` bhi, par sentence ke ant ka dot rehta hai.
3. **Par** agar number se theek pehle letter (`a` se `z`, `A` se `Z`) ho, to number kisi naam ka hissa hai aur waisa hi rehta hai: `E42` aur `E43` alag errors hain, aur `NIFTY50` ek naam hai. Number ke theek **baad** letter ho to kuch nahi badalta: `3021ms` `#ms` ban jaata hai.

Ek jaise pattern wali lines ek group hain. Ek dict return karo:

- `groups`: `top` sabse bade groups, sabse bada pehle; do barabar hon to jo pehle dikha. Har ek `{"pattern": ..., "count": ..., "first": ..., "example": ...}` hai, uski pehli line ke time aur poore text ke saath.
- `kinds`: kul kitne groups hain.
- `rest`: jo groups tumne nahi dikhaye, unmein kitni lines hain.
