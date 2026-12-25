Court ka record hall square tiles ka floor hai. Cabinets tiles par khadi hain, aur clerk ek baar me sirf ek tile north, south, east ya west chal sakta hai. Isliye tiles `(x, y)` aur `(a, b)` ke beech chalne ki doori `|x − a| + |y − b|` hai.

Hall shuru me khaali hai. Phir `q` events ek ke baad ek hote hain:

- `1 x y`: ek nayi case file tile `(x, y)` par rakhi jaati hai. Ek tile par bahut files ho sakti hain.
- `2 x y d`: tile `(x, y)` par khada clerk poochta hai ki hall me **pehle se rakhi** kitni files chalne ki doori `d` ya usse kam par hain.

**Har sawaal ka jawab do.** Function `filesNearby(events)` likho (Python aur C me: `files_nearby`) jo jawab kram se lautaye.
