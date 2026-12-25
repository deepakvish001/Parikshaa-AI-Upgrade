Mess card par paisa hostel ke chune hue naam ke under rehta hai, jaise `lunch` ya `snack`. Ek plate `price` rupaye ki hai.

**`makeCard(name, price)` likho.** Ye ek object return karta hai jisme:

- ek property jiski **key `name` ki value hai**, `0` se shuru: card ka paisa,
- `plates`: **abhi** ke paise se kitni poori plates aati hain,
- `refused`: `0` se shuru,
- `topup`: `card.topup = x` likhne par `x > 0` ho to paise mein `x` judta hai; warna paisa waisa hi rehta hai aur `refused` 1 badhta hai.

Function ke aas paas ka program card ko do tareeke se badalta hai: `card.topup = x` likhta hai, aur `card[name] = x` se paisa **seedha** bhi set karta hai. Dono ke baad `plates` sahi hona chahiye. Har step ke baad wo paisa, `plates` aur `refused` print karta hai.
