Library ka computer ek slow server se poochta hai ki shelf par kisi book ki kitni copies hain. Tumhe haal ke answers yaad rakhne hain, par sirf thode, aur zyada der nahi.

**`remember(lookup, cap, life, now)` likho.** Ye function `get(shelf, title)` return karta hai jo is pair ka answer deta hai. `lookup(shelf, title)` slow call hai, aur `now()` abhi ka minute batata hai. Dono words small letters se bane hain.

- Rakha hua answer tab tak **fresh** hai jab tak `now() - savedAt < life`, jahan `savedAt` wo minute hai jab wo `lookup` se aaya. Dobara poochne se wo naya nahi hota.
- Agar pair ka fresh answer rakha hai, to `lookup` bulaye bina wahi return karo. Ye ek **use** ginta hai.
- Warna purana answer ho to hatao, aur `lookup` bulao. Agar result `-1` hai (aisi book nahi), to use return karo aur kuch store mat karo. Warna store karo (ye bhi use ginta hai) aur return karo.
- Zyada se zyada `cap` answers store hote hain. Naye ke liye jagah chahiye to pehle wo hatao jiska aakhri use sabse purana hai, fresh ho ya na ho.
