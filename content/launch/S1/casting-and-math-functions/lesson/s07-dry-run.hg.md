**Udaharan 4: integers se floor aur ceil.** Input `130 40`. Slider follow karo. Mukhya kadam **add** hai: `seats - 1` = 39 jodne se 130 169 ban jaata hai, jo 160 (40 ka 4th multiple) paar karta hai, isliye division 4 deta hai.

| Iske baad | students | seats | full | buses |
|---|---|---|---|---|
| read | 130 | 40 | – | – |
| `full = students / seats` | 130 | 40 | 3 | – |
| `students + seats - 1` | 130 | 40 | 3 | (169) |
| `buses = 169 / 40` | 130 | 40 | 3 | 4 |

Ab ise `120 40` par chalao: add kadam 159 deta hai, jo 160 tak nahi pahunchta, isliye `buses` 3 hai, `full` jitna. Bilkul sahi: koi bachcha nahi bacha.
