**`DeliveryDesk` class ko dobara likho, taaki program chalte waqt naye shehar khul sakein.** Starter mein chalta hua code hai. Wo do shehar jaanta hai, aur uske niyam if ke andar if mein pade hain.

`fee(city, total, km)` delivery fee rupaye mein deta hai, `total` rupaye ke order ke liye jo `km` kilometre door hai:

- `-1` (hum deliver nahi karte) jab `total` `99` se kam ho, jab shehar khula na ho, ya jab `km` shehar ke `maxKm` se zyada ho;
- warna `0` jab `total` kam se kam shehar ke `freeFrom` jitna ho;
- warna `base + perKm * km`.

Jo order hum deliver nahi karte use `-1` hi milta hai, chahe `total` bada ho.

Har naya `DeliveryDesk()` in do shehron ke saath shuru hota hai:

| city | `base` | `perKm` | `maxKm` | `freeFrom` |
|---|---|---|---|---|
| `pune` | 20 | 5 | 12 | 500 |
| `nashik` | 15 | 4 | 8 | 400 |

**Naya:** `openCity(name, base, perKm, maxKm, freeFrom)` is desk par ek shehar kholta hai aur true return karta hai. Uske baad `fee` us par bhi yahi niyam lagata hai. Shehar pehle se khula ho to call false return karti hai aur kuch nahi badalti.

Program do desk istemal karta hai. Ek par khula shehar doosre par khula nahi hota.

Python mein naye method ka naam `open_city` hai.
