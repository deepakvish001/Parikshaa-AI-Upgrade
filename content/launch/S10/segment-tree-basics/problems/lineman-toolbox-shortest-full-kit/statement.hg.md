Ek power line par `n` poles ek line me hain. Pole `i` ke box me kuch spare parts hain. Parts `b` tarah ke hain, number `0` se `b - 1`. Box ek number `kit[i]` se likha jaata hai: uska bit `j` 1 hai agar box me part `j` hai.

Repair ke liye **saare `b` tarah ke parts** chahiye. Lineman kuch **lagataar** poles chunta hai aur un sab ke box kholta hai.

Tumhe `q` events milte hain, isi kram me:

- `1 i x`: pole `i` ka box dobara bhara gaya, ab `kit[i] = x`.
- `2 l r`: lineman sirf poles `l` se `r` use kar sakta hai. **Unme se kam se kam kitne lagataar poles ke box milkar saare `b` tarah ke parts dete hain, wo print karo.** Agar poles `l` se `r` sab milkar bhi kaafi nahi, to `-1` print karo.

Function `shortestKits(b, kit, events)` likho (Python aur C me: `shortest_kits`) jo type 2 events ke jawab lautaye.
