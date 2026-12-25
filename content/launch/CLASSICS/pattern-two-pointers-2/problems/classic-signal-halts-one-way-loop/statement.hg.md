Kuch gaon ke chaaron taraf ek gol (ring) line chalti hai. Us par `n` halts hain, clockwise order me `0` se `n - 1` tak number kiye hue. Har halt par ek board hai jisme ek non-zero number `s` likha hai. Halt `i` par khadi trolley ko `s` positive ho to `s` halts clockwise bheja jaata hai, aur `s` negative ho to `-s` halts anticlockwise. Halt `n - 1` ke baad halt `0` aata hai.

**One-way loop** halts ka ek set hai jahan trolley baar-baar aati hai, aisa ki:

- usme **ek se zyada** halts hon, aur
- uske har board ka **sign same** ho (trolley kabhi mud kar wapas na chale).

**Batao ki kya koi starting halt kisi one-way loop tak le jaata hai.** Loop se pehle ka raasta matter nahi karta.

Function `hasOneWayLoop(step)` likho (Python aur C me: `has_one_way_loop`) jo true ya false lautaye. Koshish karo ki sirf constant extra memory lage; tum array `step` ko badal sakte ho.
