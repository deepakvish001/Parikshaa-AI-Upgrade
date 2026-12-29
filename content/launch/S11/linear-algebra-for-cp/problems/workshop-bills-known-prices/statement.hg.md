`n` tarah ki fittings hain, har ek ka ek fixed anjaan daam `0` se `10006` tak. Kul `m` bills ek ke baad ek aate hain; bill batata hai ki har tarah ke kitne pieces liye, aur total **modulo 10007**. **Har bill ke baad batao ki kitne daam known hain. Reject hue bill ke liye uski jagah `-1` batao.**

- Jo bill pehle accept kiye gaye bills se **takraata** hai (koi bhi daam un sabko sach nahi kar sakte) wo reject hota hai aur kabhi use nahi hota. Baaki har bill accept hota hai.
- Daam **known** tab hai jab saare accepted bills ko sach karne wali har price list me uski value ek hi ho.

Function `knownPrices(n, bills)` likho (Python aur C me: `known_prices`). `bills[k]` me `n` quantities aur phir total hai.
