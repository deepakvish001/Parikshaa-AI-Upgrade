**Udaharan 4: bahut dino ke seconds.** Input `100000`. Slider follow karo aur **check** kadam par ruko: yahi kadam har sawaal me dimaag me karna hai.

| Kadam | days | perDay | total |
|---|---|---|---|
| read | 100000 | – | – |
| `perDay = 86400` | 100000 | 86400 | – |
| check: 100000 × 86400 | 100000 | 86400 | 64-bit chahiye |
| `total = days * perDay` | 100000 | 86400 | 8640000000 |

Agar `perDay` `int` hota, to `days * perDay` `int` me hota aur overflow hota, aur `long long total` ke saath bhi output galat hota.
