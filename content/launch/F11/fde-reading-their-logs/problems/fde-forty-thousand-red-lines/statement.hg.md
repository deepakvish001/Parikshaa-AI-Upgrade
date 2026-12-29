Log ki error lines ko group karo, taaki jin lines mein sirf numbers aur naam alag hain wo ek hi error gine jaayein.

Ek stock broker ek subah ki chaalis hazaar error lines bhejta hai. Tum pehle poochhte ho ki **alag-alag** errors kitne hain. Ye do ek hi hain:

`order 5521 of "Asha Rao" refused: price 1,820.50 too high`
`order 77 of "K. Iyer 2" refused: price 96 too high`

**`group_errors(lines, top)` likho.** `lines` mein time ke kram se dicts hain `{"at": "09:15:02", "text": "..."}`. Text ka **pattern** aise banao:

1. Double quotes ka har hissa, quotes samet, `"*"` ban jaata hai. Quotes hamesha jodi mein aate hain.
2. Baaki mein har number `#` ban jaata hai. Number digits ki ek kataar hai; jis `.` ya `,` ke dono taraf digit ho wo usi ka hissa hai. Isliye `1,820.50` aur `10.4.0.7` ek-ek number hain, par sentence ke ant ka dot rehta hai.
3. **Par** letter (`a` se `z`, `A` se `Z`) ke theek baad wala number waisa hi rehta hai: `E42` aur `E43` alag errors hain, `NIFTY50` ek naam hai. Number ke theek **baad** letter ho to fark nahi padta: `3021ms` `#ms` ban jaata hai.

Ek jaise pattern wali lines ek group hain. **Ek dict return karo:**

- `groups`: `top` sabse bade groups, sabse bada pehle, barabar hon to jo pehle dikha. Har ek `{"pattern": ..., "count": ..., "first": ..., "example": ...}` hai, pehli line ke time aur poore text ke saath.
- `kinds`: kul kitne groups hain.
- `rest`: na dikhaye gaye groups mein kitni lines hain.
