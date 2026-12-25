Ek courier hub me parcels Imran ke paas belt par aate hain. Belt sirf do kaam kar sakti hai: batana ki us par abhi parcel hai ya nahi (`more`), aur sabse aage wala parcel de dena (`take`). Liya hua parcel wapas nahi rakha ja sakta. Imran aksar agle parcel ka wazan dekhna chahta hai, bina use abhi accept kiye.

**Class `PeekingBelt` likho jo ek belt par bani ho, teen methods ke saath:**

- `peek()` agle parcel ka wazan lautata hai aur use intezaar me hi rakhta hai.
- `next()` agle parcel ka wazan lautata hai aur use hata deta hai.
- `has_next()` (C++, Java aur JavaScript me: `hasNext`) batata hai ki koi parcel abhi baaki hai ya nahi.

Agar koi parcel baaki nahi, to `peek()` aur `next()` `-1` lautate hain. Program operations padhta hai aur har ek ka ek jawab print karta hai; `has_next` `1` ya `0` print karta hai. C me `belt_new`, `belt_peek`, `belt_next` aur `belt_has_next` likho.
