Batao ki circular array me jump karte hue aisa loop aata hai ya nahi jisme direction kabhi na badle. `n` halts hain, clockwise order me `0` se `n - 1` tak. Har ek par non-zero number `s` hai. Halt `i` se `s` positive ho to `s` halts clockwise, aur `s` negative ho to `-s` halts anticlockwise jaate ho. Halt `n - 1` ke baad halt `0` aata hai.

**One-way loop** halts ka wo set hai jahan baar-baar aate ho, aisa ki:

- usme **ek se zyada** halts hon, aur
- uske har number ka **sign same** ho.

**Batao ki koi starting halt kisi one-way loop tak le jaata hai ya nahi.** Loop se pehle ka raasta matter nahi karta.

Function `hasOneWayLoop(step)` likho (Python aur C me: `has_one_way_loop`) jo true ya false lautaye. Koshish karo ki sirf constant extra memory lage; tum array `step` ko badal sakte ho.
