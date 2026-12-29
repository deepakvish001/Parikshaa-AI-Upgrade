**Photo album ke filters likho: `And`, `Or`, `Not`, aur ek `FilterReader` jo search text ko ek filter mein badalta hai.**

`Photo` diya hua hai; `has(tag)` true ya false deta hai. `Filter` interface bhi diya hua hai:

- `matches(photo)`: true ya false.
- `show()`: filter text ke roop mein.
- `strength()`: uska text kitni mazbooti se juda hai. Tag ka `4`, `Not` ka `3`, `And` ka `2`, `Or` ka `1`.

Ye likho:

- `And(left, right)`, `Or(left, right)` aur `Not(inner)`. Ye koi bhi filter lete hain, wo bhi jo tumne kabhi dekhe nahi.
- `FilterReader()` jisme `read(text)` hai: text ka filter return karta hai.

Text mein tags, `and`, `or`, `not`, `(` aur `)` hote hain, beech mein ek space. `not` `and` se pehle lagta hai, aur `and` `or` se pehle: `a or not b and c` ka matlab `a or ( ( not b ) and c )` hai. Har text sahi hota hai.

`show()` `x and y`, `x or y` aur `not x` likhta hai, jahan `x` aur `y` hisson ke text hain. **Hissa brackets mein, `( x )`, tabhi aata hai jab uski `strength()` us filter se kam ho jiske andar wo hai.** Isliye `( a and ( b and c ) )` ka show `a and b and c` hai.

Tumhari classes ke aas paas ke program ka apna ek filter hai, `Xor`, jiski strength `0` hai. Wo use tumhare `And`, `Or` aur `Not` mein daalta hai.
