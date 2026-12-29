**Function `bag_counts(codes, renames, bag_of, bags)` likho.** `codes` codes ki Series hai, `renames` purane code se naye code ka dict, `bag_of` code se bag name ka dict, aur `bags` bag names ki list. Whole numbers ki list return karo: `bags` ke order me har bag ke parcels (khali bag ke liye `0`), aur uske baad held parcels ki ginti.

- Pehle har purane code ko naya naam do. Har code **zyada se zyada ek baar** rename hota hai: naya naam dobara rename nahi hota, chahe wo purane codes me bhi ho.
- Phir `bag_of` bag batata hai. Jo code usme nahi wo kisi bag me nahi jaata: wo **held** hai.
- Code poore word ki tarah match ho: `R` rename karne se `RX` nahi badalta.
