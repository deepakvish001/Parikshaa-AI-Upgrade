Shivaji Hostel ke mess me steel ki plates teen shelves par rakhi jaati hain: `A`, `B` aur `C`. Aaj raat Raju ko `n` plates ka ek stack ek shelf se doosri shelf par shift karna hai. Plates ke size `1` se `n` tak hain. Plate `1` sabse chhoti hai aur sabse upar hai; plate `n` sabse badi hai aur sabse neeche hai.

Ek **move** me ek shelf ki sabse upar wali plate uthakar doosri shelf ke upar rakhi jaati hai. Raju ke do niyam hain:

- wo ek baar me ek hi plate uthata hai, hamesha sabse upar wali;
- wo kabhi badi plate ko chhoti plate ke upar nahi rakhta.

Stack shelf `src` par shuru hota hai aur use shelf `dst` par usi kram me khatam hona hai. Teesri shelf **helper** shelf `via` hai.

Sabse kam moves wala theek ek hi tareeka hai. **Har test ke liye us tareeke ke moves ki ginti print karo, phir khud moves kram se.** Har move ko `plate x: P -> Q` likho: plate `x` shelf `P` se shelf `Q` par jaati hai.

Ise ek recursive function `movePlates(n, src, dst, via, moves)` se likho (Python aur C me: `move_plates`). Ye moves ko `moves` me jodta hai aur lautata hai ki usne kitne moves kiye. Chhoti call par bharosa karo: agar `movePlates(n - 1, ...)` `n - 1` chhoti plates ko shift kar sakta hai, to plate `n` ke liye kya bachta hai?
