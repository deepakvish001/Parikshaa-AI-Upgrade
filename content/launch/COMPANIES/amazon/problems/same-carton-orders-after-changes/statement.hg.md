Ek packing shed me `n` orders aate hain, number `1` se `n` tak. Har order ki slip par kuch lines hain. Har line `item qty` hai: positive `qty` us item ke utne piece jodti hai, negative `qty` unhe hata deti hai. Ek hi item kai lines par aa sakta hai.

Item ki **final quantity** uski saari lines ka sum hai. Agar ye sum `0` ya usse kam hai, to item carton me **nahi** hai. Jis order me koi item nahi bacha, use carton nahi chahiye.

Do orders ko **same carton** tab chahiye jab unme same items same final quantity ke saath hon. Lines ke kram se fark nahi padta.

**Teen numbers batao: kitne alag cartons chahiye, sabse popular carton kitne orders ka hai, aur us carton wale orders me sabse chhota order number.** Agar kai cartons barabar popular hain, to wo lo jiske pehle order ka number sabse chhota hai.

Function `packingSummary(orders)` likho (Python aur C me: `packing_summary`).
