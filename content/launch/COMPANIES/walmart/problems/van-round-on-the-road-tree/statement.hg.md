`n` gaon `n - 1` do-tarfa sadkon se jude hain, aur har gaon se har gaon pahunch sakte hain. Gaon `1` zila shahar hai. Har gaon `i > 1` se gaon `parent_i` tak `len_i` km ki sadak hai, jahan `parent_i < i`.

Har din store ek van bhejta hai. Van **gaon `s` se shuru hoti hai** aur use list ke har gaon me delivery karni hai, kisi bhi kram me. Wo kisi gaon se ya sadak par jitni baar chahe guzar sakti hai. Din **aakhri delivery par khatam** hota hai: van wapas nahi aati.

**Har din ke liye batao ki van ko kam se kam kitne kilometre chalna padega.**

Din ek doosre se alag hain. List me koi gaon ek se zyada baar aa sakta hai, aur usme `s` bhi ho sakta hai.

Function `deliveryRoutes(n, parent, length, days)` likho (Python me: `delivery_routes`; C me lists flat arrays me aati hain). Har din me `s` aur stops ki list hai; har din ke liye ek number lautao.
