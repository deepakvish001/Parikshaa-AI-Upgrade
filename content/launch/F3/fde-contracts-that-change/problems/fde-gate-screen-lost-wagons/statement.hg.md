Ek cement plant apne gate ki screen par aane wale wagon dikhata hai. Data ek freight railway ki status feed se aata hai. Railway teen fields ko naye naam de rahi hai, ek ek zone karke, isliye kuch mahine dono tarah ke record aayenge. Monday se screen ki aadhi rows khaali hain.

| Screen par | Purana naam | Naya naam |
|---|---|---|
| `wagon` | `wagon` | `wagon_no` |
| `late` | `delay_min` | `late_min` |
| `loaded` | `loaded` | `is_loaded` |

**`read_wagon(record)` likho.** Ise feed ka ek record dict mein milta hai aur ye chaar keys wala dict lautata hai: `wagon`, `late`, `loaded` aur `old`.

- Teeno fields ke liye **naye** naam wali value lo. Wo na ho tabhi purane naam wali value lo.
- `null` (Python mein `None`) ka matlab hai ki value nahi hai. `0` aur `false` asli values hain.
- Dono naamon mein value na ho to field `None` hai.
- Kuch zone ek hi record mein dono naam bhejte hain, aur dono values alag ho sakti hain. Tab naya naam jeetega.
- `old` un purane naamon ki list hai jinki value tumne li. Plant ise dekhkar jaanega ki purane naam ki zaroorat kab khatam hui.

Record ke baaki fields se koi farak nahi padta.
