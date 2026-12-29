**Boxes aur variables ki script chalao, aur har `print` aur `same` line ke liye ek line print karo.** Box me ek number hota hai. Variable ek box par ya kahin nahi (`null`) point karta hai; sab `null` se shuru hote hain, aur kai ek box par point kar sakte hain. `x`, `y` variables hain aur `v` number.

| Line | Kya karti hai |
|---|---|
| `x = new v` | `v` wala **naya** box; `x` us par point karta hai. |
| `x = y` | `x`, `y` ke box par (ya `null`). Box copy nahi hota. |
| `x = null` | `x` kahin point nahi karta. |
| `x.val = v` | `x` ke box me `v` daalta hai. Us box wala har variable dekhta hai. |
| `print x` | `x` ke box ka number, ya `null`. |
| `same x y` | `x` aur `y` **same box** par hon to `YES`, warna `NO`. Do `null` same hain. |

`runScript(lines)` function likho (Python me: `run_script`) jo print hui lines lautaaye. C me `run_line(line)` likho, jo ek line chalaye aur output print kare.

- `same` boxes poochhta hai, numbers nahi: 7 wale do alag boxes par `NO`.
- `x = new v` us box ko kabhi nahi badalta jis par `x` pehle tha.
- `x.val = v` tabhi aata hai jab `x` kisi box par ho.
- Kam se kam ek `print` ya `same` line hai.
