Post office parcels ko ek shelf par rakhta hai. Program har parcel ko `Parcel*` mein rakhta hai, insured wale ko bhi, aur `delete` se hatata hai.

**Classes `Parcel` aur `Insured` likho** (doosri class `Parcel` ka child hai):

- `Parcel(id)` global `openParcels` mein `1` jodta hai. Destroy hote waqt wo `1` wapas leta hai aur `close <id>` print karta hai.
- `Insured(id, value)` global `coverTotal` mein `value` bhi jodta hai. Destroy hote waqt `value` wapas leta hai aur `release <id> <value>` print karta hai. Uski `release` line `close` line se pehle aati hai.

`Parcel` ka destructor virtual hona chahiye, warna program compile nahi hota. Baaki likha hua hai.
