Classes `Parcel` aur `Insured` (`Parcel` ka child) aise likho ki `Parcel*` se `delete` karne par kisi bhi parcel ki poori cleanup ho.

- `Parcel(id)` global `openParcels` mein `1` jodta hai. Destroy hote waqt wo `1` wapas leta hai aur `close <id>` print karta hai.
- `Insured(id, value)` global `coverTotal` mein `value` bhi jodta hai. Destroy hote waqt `value` wapas leta hai aur `release <id> <value>` print karta hai. Uski `release` line `close` line se pehle aati hai.

`Parcel` ka destructor virtual hona chahiye, warna program compile nahi hota. Baaki likha hua hai.
