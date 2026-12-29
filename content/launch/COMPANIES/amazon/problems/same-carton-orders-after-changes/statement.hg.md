Un orders ko group karo jinke aakhir me bilkul same items aur quantities hain. `n` orders hain, number `1` se `n`. Order me kuch lines hain, har ek `item qty`: positive `qty` utne piece jodti hai, negative `qty` hatati hai. Ek item kai lines par aa sakta hai.

Item ki **final quantity** uski saari lines ka sum hai. Sum `0` ya kam ho to item carton me **nahi** hai. Jis order me koi item nahi bacha, use carton nahi chahiye.

Do orders ko **same carton** tab chahiye jab unme same items same final quantity ke saath hon. Lines ke kram se fark nahi padta.

**Teen numbers batao: kitne alag cartons chahiye, sabse popular carton kitne orders ka hai, aur us carton wale orders me sabse chhota order number.** Kai cartons barabar popular hon to wo lo jiske pehle order ka number sabse chhota hai.

Function `packingSummary(orders)` likho (Python aur C me: `packing_summary`).
