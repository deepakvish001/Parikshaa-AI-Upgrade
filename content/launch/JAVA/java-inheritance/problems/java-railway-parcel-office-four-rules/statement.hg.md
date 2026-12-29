Parcels par charge lagane wale `Office` aur `ExpressOffice extends Office` likho. `Parcel` (`int weight`) aur `Fragile extends Parcel` (`int layers`) likhe hue hain.

`Office`:
- field `long rate`, `10` se shuru, `final` nahi
- field `final long seal`, constructor mein `header()` se set
- `long header()` `500 + rate` deta hai
- `long stamp(Parcel p)` `p.weight * rate` deta hai, plus object sach mein `Fragile` ho to `2 * layers`
- `long stamp(Fragile f)` `30` plus wo jo usi object ko `Parcel` maan kar `stamp` de
- `void keep(long amount)` register mein charge jodta hai; `long lastSum(int k)` aakhri `k` charges ka sum (kam hon to sab)

`ExpressOffice`:
- **apna field** `long rate` declare karta hai, `25` se shuru (inherited `10` hi rahta hai)
- `header()` `100 + rate` deta hai
- `stamp(Parcel p)` `Office` ka `p` wala charge plus `p.weight * rate` deta hai
- koi aur `stamp` declare nahi karta
