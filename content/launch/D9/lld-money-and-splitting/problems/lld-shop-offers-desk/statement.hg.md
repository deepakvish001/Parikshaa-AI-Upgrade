**`Basket`, `FreeUnits`, `ItemPercent`, `PairPrice` aur `OfferDesk` classes likho**, jo kai chalte offers wali dukaan ka bill banati hain.

Do interface diye hue hain. `BasketView` wo hai jo offer ko basket ka dikhta hai: `count(item)`, `price(item)` aur `total()`. `Offer` mein `name()` aur `saving(basket)` hain: ye offer akela us basket par kitne rupaye kam karega.

- `Basket()` ek `BasketView` hai aur khaali shuru hota hai:
  - `put(item, price, count)` units jodta hai. Naya price phir basket mein us item ke **saare** units par lagta hai.
  - `take(item, count)` units nikaalta hai aur true return karta hai. `count` se kam units hon to false return karta hai aur kuch nahi badalta.
  - `count(item)` aur `price(item)` `0` hain jab koi unit na ho. `total()` sab kuch ka price hai.
- `FreeUnits(name, item, buy, free)`: item ke `buy + free` units ke har poore set mein `free` units muft hain.
- `ItemPercent(name, item, percent)`: item ke saare units ke price ka `percent` %, neeche round karke.
- `PairPrice(name, first, second, price)`: dono ka ek ek unit saath mein `price` ka hai. Jitne jode ban sakein utne banata hai; joda is tarah sasta na pade to saving `0` hai.
- `OfferDesk()`:
  - `addOffer(group, offer)` ek group mein offer shuru karta hai.
  - `endOffer(name)` us naam ka chalta offer band karta hai aur true return karta hai; koi na ho to false.
  - `bill(basket)` words ki list return karta hai, jaisa neeche hai.

**Har group mein se sirf sabse badi saving wala offer ginta hai**; barabar hon to jo pehle joda gaya. Groups alphabetical order (`-`, phir digits, `_`, letters) mein liye jaate hain, aur unki savings judti hain. Har saving poore basket par nikalti hai, par ek group utne se zyada kam nahi kar sakta jitna dena abhi baaki hai: tab uski saving utni hi kar di jaati hai.

Bill hai `total:T`, phir har us group ka `name:saving` jiski saving katne ke baad `0` se upar ho, phir `pay:P`. Wo kisi basket ko nahi badalta, aur ek desk kai baskets ke kaam aata hai.

Program ke paas apna ek offer hai, `BigBasket`.

Python mein: `add_offer`, `end_offer`.
