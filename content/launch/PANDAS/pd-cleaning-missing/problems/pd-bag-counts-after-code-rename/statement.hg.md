Post office parcel par likhe service code se unhe bags mein daalta hai. Kuch codes **rename** ho gaye hain, par purane parcels par purana code hi hai. Pehle har purane code ko uska naya naam do. Har code **zyada se zyada ek baar** rename hota hai: naya naam dobara rename nahi hota, chahe wo purane codes mein bhi likha ho.

Phir sorting list batati hai ki (naya) code kis bag mein jaata hai. Jo code list mein nahi hai wo kisi bag mein nahi jaata: wo **held** hai.

**Function `bag_counts(codes, renames, bag_of, bags)` likho.** `codes` codes ki Series hai, `renames` purane code se naye code ka dict, `bag_of` code se bag name ka dict, aur `bags` bag names ki list. Whole numbers ki list return karo: `bags` ke order mein har bag ke parcels (khali bag ke liye `0`), aur uske baad held parcels ki ginti.

Code poore word ki tarah match hona chahiye: `R` ko rename karne se `RX` nahi badalta.
