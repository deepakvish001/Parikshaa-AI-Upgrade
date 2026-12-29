Aisa wagon record padho jiske fields ke naam purane ya naye ho sakte hain.

Ek cement plant apne gate ki screen par aane wale wagon dikhata hai. Railway teen fields ke naam badal rahi hai, ek ek zone karke, isliye dono tarah ke record aate hain, aur aadhi rows khaali hain.

| Screen par | Purana naam | Naya naam |
|---|---|---|
| `wagon` | `wagon` | `wagon_no` |
| `late` | `delay_min` | `late_min` |
| `loaded` | `loaded` | `is_loaded` |

**`read_wagon(record)` likho.** `record` feed ka ek record hai, ek dict. Uske baaki fields se farak nahi padta.

1. Har field ke liye **naye** naam wali value lo. Wo na ho tabhi purane naam wali lo.
2. `null` (Python mein `None`) ka matlab hai ki value nahi hai. `0` aur `false` asli values hain.
3. Dono naamon mein value na ho to field `None` hai.
4. Record mein dono naam hon aur values alag hon, to naya naam jeetega.

**Ek dict return karo** jisme `wagon`, `late`, `loaded` aur `old` hain. `old` un purane naamon ki list hai jinki value tumne li.
