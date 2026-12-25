Ek museum me gol gallery hai jisme `n` kamre hain, number `1` se `n`. Darwaza `i` kamra `i` aur kamra `i + 1` ko jodta hai, aur darwaza `n` kamra `n` aur kamra `1` ko.

Raat me guard kisi kamre se shuru karta hai aur chalta rehta hai. Har step me wo ek darwaze se bagal wale kamre me jaata hai, kisi bhi taraf. Wo kisi bhi kamre me ruk sakta hai. Har darwaze par ek counter hai. Subah darwaza `i` batata hai ki guard usse `uses[i]` baar guzra.

Guard ko yaad nahi ki wo kahan tha. **Aise pairs (pehla kamra, aakhri kamra) gino jinke liye koi walk theek yahi counters de.** Dono kamre ek hi ho sakte hain, aur `(2, 5)` aur `(5, 2)` alag pairs hain.

Function `countNights(n, uses)` likho (Python aur C me: `count_nights`).
