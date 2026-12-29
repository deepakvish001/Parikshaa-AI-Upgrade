**`PayPerUse`, `Pack` aur `Adviser` classes likho**, taaki phone ki dukaan customer ko sabse sasta plan bata sake aur ye bhi ki uska daam itna kyun hai.

Teen cheezein di hui hain. `Usage` mein ek mahine ke `minutes` aur `gigs` fields hain. `Quote` mein `price` aur `reason` hain, aur wajah ek text hai. `Plan` interface mein ek method hai, `quote(usage)`: wo `Quote` return karta hai, ya kuch nahi jab is usage ke liye plan mumkin nahi. Kuch nahi matlab Python mein `None`, Java aur JavaScript mein `null`, aur C++ mein `nullopt`.

- `PayPerUse(perMinute, perGig)` hamesha mumkin hai. Daam `minutes * perMinute + gigs * perGig` hai. Wajah `counted M minutes and G gb` hai, usage ke minutes aur gigs ke saath.
- `Pack(price, minutes, gigs)` tab mumkin hai jab usage mein zyada se zyada itne minutes aur itne gigs hon. Wajah `unused M minutes and G gb` hai, pack mein jo bach gaya uske saath.
- `Adviser()` bina plans ke shuru hota hai:
  - `add(name, plan)` `true` return karta hai, ya naam pehle se ho to kuch nahi badalta aur `false`.
  - `remove(name)` `true` return karta hai, ya naam na ho to `false`. Jo plan baad mein phir joda jaaye wo aakhir mein aata hai.
  - `advise(usage)` sabse saste mumkin plan ka `name price reason` deta hai, ek ek space ke saath. Barabar hone par pehle joda gaya plan jeetta hai. Koi plan mumkin na ho to `none`.

**Ek `advise` mein har plan se theek ek baar poochha jaata hai.** Program ke paas apna ek plan hai, `Trial`. Wo ginta hai ki usse kitni baar poochha gaya, aur ye apni wajah mein likhta hai.
