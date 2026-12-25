Ek joiner `n` tarah ki fittings kharidta hai. Har tarah ka ek fixed daam hai, `0` se `10006` tak ka number, jo use pata nahi. Supplier ek ke baad ek `m` bills bhejta hai. Bill batata hai ki har tarah ke kitne pieces liye, aur total **modulo 10007** (supplier ka purana meter bas itna dikhata hai).

Jo bill pehle accept kiye gaye bills se **takraata** hai (koi bhi daam un sabko sach nahi kar sakte) wo galti hai: use reject kiya jaata hai aur kabhi use nahi hota. Baaki har bill accept hota hai.

Daam **known** tab hai jab saare accepted bills ko sach karne wali har price list me uski value ek hi ho.

**Har bill ke baad batao ki kitne daam known hain. Reject hue bill ke liye uski jagah `-1` batao.**

Function `knownPrices(n, bills)` likho (Python aur C me: `known_prices`). `bills[k]` me `n` quantities aur phir total hai.
