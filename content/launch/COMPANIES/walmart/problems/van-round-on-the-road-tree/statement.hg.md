`n` gaon `n - 1` do-tarfa sadkon se tree ki tarah jude hain. Gaon `1` zila shahar hai, aur har gaon `i > 1` se `parent_i` tak `len_i` km ki sadak hai, jahan `parent_i < i`. Har din van **gaon `s` se shuru hoti hai** aur use list ke har gaon me delivery karni hai, kisi bhi kram me. **Har din ke liye batao ki van ko kam se kam kitne kilometre chalna padega.**

- Gaon ya sadak se jitni baar chahe guzar sakti hai.
- Din **aakhri delivery par khatam** hota hai: van wapas nahi aati.
- Din alag alag hain. List me gaon ek se zyada baar aa sakta hai, aur `s` bhi ho sakta hai.

Function `deliveryRoutes(n, parent, length, days)` likho (Python me: `delivery_routes`; C me lists flat arrays me aati hain). Har din me `s` aur stops ki list hai; har din ke liye ek number lautao.
