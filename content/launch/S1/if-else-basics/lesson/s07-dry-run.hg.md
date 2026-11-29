**Udaharan 5: aadha ticket.** Input `8 120`. Slider follow karo aur **check** frame dekho: wahi jagah hai jahan program raasta chunta hai.

| Iske baad | age | price | pay | condition |
|---|---|---|---|---|
| read | 8 | 120 | – | – |
| `pay = price` | 8 | 120 | 120 | – |
| `age < 12` | 8 | 120 | 120 | true |
| `pay = price / 2` | 8 | 120 | 60 | – |
| print | 8 | 120 | 60 | – |

Ab `12 120` ke liye khud dry run karo. Kya 12 < 12? Nahi, isliye block chhoot jaata hai aur 120 chhapta hai. Agar niyam "12 ya kam" hota, to condition `age <= 12` hoti.
