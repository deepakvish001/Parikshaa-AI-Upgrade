**`LargestFirst` aur `SnackMachine` classes likho**: ek machine jo coins par snacks bechti hai, chhutta deti hai aur service ke liye khulti hai.

`ChangeMaker` interface diya hua hai. `pick(amount, coins)` ko `0` se badi amount aur coin ki value se ginti ka map milta hai. Wo aise coins ki list return karta hai jinka jod `amount` ho, warna khaali list. **Wo mile hue map ko kharch kar sakta hai**, isliye machine use alag map de.

`LargestFirst()` badi se chhoti value tak jaata hai aur har ek ke utne coins leta hai jitne fit aur maujood hon. Kuch bach jaaye to khaali list return karta hai, dobara koshish nahi karta.

`SnackMachine(changeMaker)` khaali shuru hoti hai, service mein nahi. Coins `1`, `2`, `5`, `10` aur `20` hain.

- `openService()`: `false` jab service mein ho ya `credit()` `0` se upar ho. `closeService()`: `false` jab service mein na ho.
- `load(slot, price, count)`: service ke bahar `false`. Jaane hue slot ko naya price milta hai, aur `count` uske snacks mein judta hai.
- `addCoins(value, count)`: chhutte ke coins. Service ke bahar ya jo coin nahi, uspar `false`.
- `insert(value)`: khareedne wale ka coin. Service mein ya jo coin nahi, uspar `false`.
- `credit()`: daale gaye coins ka jod jo na kharch hue na wapas gaye.
- `buy(slot)` pehla sahi word return karta hai: `service` (service mein), `unknown` (aisa slot nahi), `sold_out`, `short` (credit price se kam), `no_change`, `ok`.
- `cancel()`: daale gaye coins aane ke kram mein tray mein rakhta hai aur unka jod return karta hai, chahe `0`.
- `takeTray()`: tray khaali karke uske coins return karta hai, purana pehle.
- `cash()`: machine ke apne coins ka jod, credit aur tray ke bina.

`ok` par daale gaye coins chhutta chunne se **pehle** machine ke ho jaate hain, isliye wo bhi chhutta ban sakte hain. Chhutta chune hue kram mein tray mein jaata hai, ek snack nikalta hai aur credit `0` hota hai. Kisi aur word par **kuch nahi badalta**.

Program ek saath kai machines chalata hai aur uska apna `SmallestFirst` hai.

Python mein naam `open_service`, `close_service`, `add_coins` aur `take_tray` hain.
