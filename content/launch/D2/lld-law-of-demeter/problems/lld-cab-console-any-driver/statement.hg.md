**`Console` ko saaf karo aur `CardDriver` poora karo**, taaki cab office kisi bhi tarah ke driver se fee le sake.

Tumhare editor mein purana console hai. Wo driver ka wallet kholta hai, card nikaalta hai aur paisa khud hi kaat leta hai. Jab tak har driver card se deta tha, ye chalta tha. Ab drivers cash bhi rakhte hain, aur kuch drivers ke paas wallet hai hi nahi.

`Driver` interface diya hua hai:

- `pay(amount)`: poori rakam deta hai aur true return karta hai, ya kuch nahi badalta aur false return karta hai.
- `left()`: driver ke paas bacha hua paisa.

Ye likho:

- `CardDriver(card, cash)`: aisa driver jiske card par `card` rupaye aur note mein `cash` rupaye hain.
  - `pay(amount)` card mein kaafi ho to poori rakam card se leta hai. Warna cash kaafi ho to poori rakam cash se. Warna false return karta hai. **Ek fee kabhi dono mein baanti nahi jaati.**
  - `left()` card aur cash milakar return karta hai.
- `Console()`: shuru mein kuch jama nahi hota.
  - `collect(driver, amount)` driver se fee dilwata hai, **`pay` ki theek ek call** se, aur fee mili to true, warna false return karta hai.
  - `collected()` saari mili hui fees ka jod return karta hai.
  - `refused()` batata hai kitni fees nahi mili.

Program ke paas apna `FleetDriver` hai: paisa fleet ke maalik ke account se jaata hai, card hota hi nahi. `Wallet` aur `Card` ko tum badal ya hata sakte ho.
