Variable ko uski apni value se badalna itna aam hai ki chhote roop bane hain:

| Chhota roop | Matlab |
|---|---|
| `x += 5;` | `x = x + 5;` |
| `x -= 4;` | `x = x - 4;` |
| `x *= 2;` | `x = x * 2;` |
| `x /= 3;` | `x = x / 3;` |
| `x %= 4;` | `x = x % 4;` |
| `x++;` | `x = x + 1;` |
| `x--;` | `x = x - 1;` |

Udaharan 4 inhe `score` par ek ke baad ek lagata hai: 10 → 15 → 30 → 26 → 27 → 9 → 1.

**`i++` aur `++i`.** Akeli line par dono 1 jodte hain. Bade expression ke andar alag hain: `int x = i++;` `x` ko **purani** value deta hai aur phir 1 jodta hai, jabki `int y = ++i;` pehle 1 jodta hai aur **nayi** value deta hai. `i = 5` ke saath `x` 5 banta hai (aur `i` 6), par `y` 6 banta hai. Hairaani se bachne ke liye `++` sirf apni line par use karo.
