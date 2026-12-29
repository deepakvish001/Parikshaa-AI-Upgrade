**`PriceBoard` aur `LimitAlert` classes likho**, taaki buyer ko message mile jab daam uski apni limit tak neeche aa jaaye.

Do interfaces diye hue hain. `PriceWatcher` mein `priceChanged(item, price)` hai: board ise naye daam ke saath call karta hai. `Outbox` mein `send(name, item, price)` hai: ye ek message bhejta hai.

- `PriceBoard()` ko shuru mein koi daam pata nahi.
  - `watch(item, watcher)` `true` deta hai, ya `false` agar ye watcher is item ko pehle se dekh raha hai. Ye watcher ko abhi ka daam nahi batata.
  - `unwatch(item, watcher)` `true` deta hai, ya `false` agar wo is item ko nahi dekh raha.
  - `setPrice(item, price)`: daam pehle se yahi ho to kisi ko nahi batata aur `false` deta hai. Warna is item ke har watcher ko batata hai, watch karne ke kram mein, aur `true` deta hai. Item ka pehla daam bhi badlaav hai.
- `LimitAlert(name, limit, outbox)` ek watcher hai. Jab ise `limit` **ke barabar ya usse kam** daam bataya jaaye, ye `outbox` ko ek message bhejta hai. Phir is item ke liye chup rehta hai jab tak ise `limit` se upar ka daam na bataya jaaye; uske baad agla kam daam phir message hai. Ek alert kai items dekh sakta hai, har ek ka hisaab alag.

Alert sirf un daamon se chalta hai jo use bataye gaye, tab bhi jab usne kuch der dekhna chhod diya ho. Jo item ko phir se watch kare wo sabse peeche khada hota hai.

Program ke paas apna ek watcher hai, `Echo`. Use har daam chahiye aur uski koi limit nahi.

Python mein methods `price_changed` aur `set_price` hain.
