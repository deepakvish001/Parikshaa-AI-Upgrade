Ek train mein do coaches hain, `A` aur `B`. Har coach ka ek chart hai jisme booked berths hain. Berth ek whole number hai.

**Class `BerthChart` likho.** Naya chart khaali hota hai. Usme ye hona chahiye:

- `book(b)`: berth `b` book karo. `True` lautao, ya `False` agar wo pehle se booked thi.
- `cancel(b)`: berth `b` free karo. `True` lautao, ya `False` agar wo booked nahi thi.
- `len(chart)`: kitni berths booked hain.
- `b in chart`: berth `b` booked hai ya nahi.
- `chart[i]`: position `i` wali booked berth, jab booked berths **chhote number se bade** tak khadi hon. Positions `0` se shuru hoti hain. Negative `i` ant se ginta hai, to `chart[-1]` sabse badi hai. Agar aisi position nahi hai to `IndexError` raise karo.

Class ke aas paas ka program likha hua hai. Wo `q` commands chalata hai, har ek coach `A` ya `B` par:

- `book c b` aur `cancel c b` `yes` ya `no` print karte hain.
- `has c b` `yes` ya `no` print karta hai.
- `len c` ginti print karta hai.
- `get c i` `chart[i]` print karta hai, ya `IndexError` par `none`.
- `all c` `for b in chart` chalata hai aur berths ek line mein print karta hai, ya chart khaali ho to `empty`.
