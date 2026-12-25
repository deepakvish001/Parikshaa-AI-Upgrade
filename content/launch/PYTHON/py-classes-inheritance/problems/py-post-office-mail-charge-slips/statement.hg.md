Post office har mail ke liye ek slip chhapta hai. Sab slips ek hi tarah banti hain, par har kind apna charge khud nikalta hai.

**Classes `Mailpiece`, `Letter` aur `Parcel` likho.**

- `Mailpiece` sirf ek common parent hai. Wo har child se do methods maangta hai: `kind()` (ek word) aur `charge()` (rupaye). Sabko ek method deta hai: `slip(registered)` text `"<kind> <amount>"` return karta hai, jahan amount `charge()` hai, aur `registered` true ho to 17 aur.
- Khud `Mailpiece` banana, ya aisa child banana jisme `kind()` ya `charge()` nahi hai, object bante waqt hi `TypeError` dena chahiye.
- `Letter(w)`: kind `Letter`, har shuru hue 20 gram ke 5 rupaye.
- `Parcel(w)`: kind `Parcel`, pehle 500 gram ke 40 rupaye, phir har aage shuru hue 500 gram ke 10 aur.

Classes ke aas paas ka program likha hua hai. Wo `Mailpiece` ke apne children bhi likhta hai.
