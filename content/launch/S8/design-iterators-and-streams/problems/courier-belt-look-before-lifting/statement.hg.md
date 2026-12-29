Aise source par `peek` jodo jo sirf ye bata sakta hai ki item bacha hai, aur use de sakta hai.

Belt par parcels aate hain. Wo sirf do kaam karti hai: batana ki us par abhi parcel hai ya nahi (`more`), aur sabse aage wala parcel de dena (`take`). Liya hua parcel wapas nahi rakha ja sakta.

**Class `PeekingBelt` likho jo ek belt par bani ho, teen methods ke saath:**

- `peek()` agle parcel ka wazan lautata hai aur use intezaar me hi rakhta hai.
- `next()` agle parcel ka wazan lautata hai aur use hata deta hai.
- `has_next()` (C++, Java aur JavaScript me: `hasNext`) batata hai ki koi parcel abhi baaki hai ya nahi.

Koi parcel baaki na ho to `peek()` aur `next()` `-1` lautate hain. Program operations padhta hai aur har ek ka ek jawab print karta hai; `has_next` `1` ya `0` print karta hai. C me `belt_new`, `belt_peek`, `belt_next` aur `belt_has_next` likho.
