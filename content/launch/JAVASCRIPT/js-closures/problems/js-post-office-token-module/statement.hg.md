**Value `PostOffice` banao** (ek module) un parcel counters ke liye jo **ek hi token machine** share karte hain, par har counter **apni** queue rakhta hai. Isme do functions hain:

- `PostOffice.openCounter(cap)` naya counter return karta hai jismein functions `book`, `send` aur `load` hain.
- `PostOffice.issued()` batata hai ki ab tak saare counters milakar kitne tokens diye gaye.

Counter aise chalta hai:

- `book(weight)`: agar yahan pehle se `cap` parcels wait kar rahe hain, to `-1` return karo aur koi token use mat karo. Warna agla token lo (pehla `101` hai), parcel queue mein daalo aur token return karo.
- `send()`: sabse purana wait karta parcel hatao aur uska token return karo, ya `-1` agar koi wait nahi kar raha.
- `load()`: is counter par wait kar rahe parcels ka total weight return karo.

Bahar ka koi na machine badal sake na queue. Program functions ko unke objects se nikaal kar akela bulata hai, jaise `const book = counter.book; book(5)`. Wo objects par apni properties bhi likhta hai (jaise `queue` ya `count`). Dono se koi answer nahi badalna chahiye.
