Railway parcel office har parcel par charge ka stamp lagata hai. Express office wahi kaam apne tareeke se karta hai. Classes `Parcel` (field `int weight`) aur `Fragile extends Parcel` (field `int layers`) likhi hui hain.

**`Office` aur `ExpressOffice extends Office` likho.**

`Office`:
- field `long rate` jo `10` se shuru hota hai, `final` nahi
- field `final long seal`, constructor mein `header()` se set hota hai
- `long header()` `500 + rate` return karta hai
- `long stamp(Parcel p)` `p.weight * rate` return karta hai, aur object sach mein `Fragile` ho to `2 * layers` aur
- `long stamp(Fragile f)` `30` aur usme wo jodta hai jo `stamp` usi object ko `Parcel` ki tarah rakhne par deta hai
- `void keep(long amount)` register mein charge jodta hai, aur `long lastSum(int k)` aakhri `k` rakhe gaye charges ka sum deta hai (kam hon to sabka)

`ExpressOffice`:
- **apna field** `long rate` declare karta hai jo `25` se shuru hota hai (inherited wala `10` hi rehta hai)
- `header()` `100 + rate` return karta hai
- `stamp(Parcel p)` wo deta hai jo `Office` `p` ke liye leta hai, aur `p.weight * rate`
- wo koi aur `stamp` declare nahi karta
