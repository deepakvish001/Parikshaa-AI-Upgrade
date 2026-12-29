**Function `arrange(line)` likho.** Ye `vector<Parcel>` ko usi jagah teen groups mein reorder kare. Har parcel ka code, flag `ready` aur flag `express` hai.

1. jo parcels ready aur express hain,
2. jo ready hain par express nahi,
3. jo ready nahi hain (express ho ya na ho).

**Har group ke andar parcels apna purana order rakhte hain.**

**Function `arrange(line)` likho.** Wo `vector<Parcel>` ko usi jagah reorder karta hai aur `pair<int, int>` return karta hai: group 1 ka size, aur saare ready parcels ki ginti. Aas paas ka program parcels padhta hai aur tumhara result print karta hai.
