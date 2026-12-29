**`makeCard(name, price)` likho.** Ye mess card ka object return karta hai; ek plate `price` rupaye ki hai. Object mein:

- ek property jiski **key `name` ki value hai** (jaise `lunch` ya `snack`), `0` se shuru: card ka paisa,
- `plates`: **abhi** ke paise se kitni poori plates aati hain,
- `refused`: `0` se shuru,
- `topup`: `card.topup = x` likhne par `x > 0` ho to paise mein `x` judta hai; warna paisa waisa hi rehta hai aur `refused` 1 badhta hai.

Function ke aas paas ka program card ko do tareeke se badalta hai: `card.topup = x` likhta hai, aur `card[name] = x` se paisa **seedha** bhi set karta hai. Dono ke baad `plates` sahi hona chahiye. Har step ke baad wo paisa, `plates` aur `refused` print karta hai.
