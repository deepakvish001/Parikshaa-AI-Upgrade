**`RechargeWallet` aur `GiftWallet` classes ko theek karo**, taaki dukaan bina kisi jhatke ke festival bonus de sake.

Do interfaces diye hue hain:

- `Wallet` mein `balance()` hai, yaani andar ke rupaye, aur `pay(amount)`. Balance kam se kam `amount` ho to `pay` utna nikaalta hai aur true return karta hai. Warna false return karta hai aur kuch nahi badalta.
- `Rechargeable` wo `Wallet` hai jisme `recharge(amount)` bhi hai. Uska vaada: paisa hamesha andar jaata hai.

Dono classes:

- `RechargeWallet(balance)` `balance` rupaye se shuru hota hai aur `Rechargeable` hai.
- `GiftWallet(balance)` `balance` rupaye se shuru hota hai aur usse pay kar sakte hain, par paisa phir kabhi andar nahi jaata. Wo `Wallet` hai aur **`Rechargeable` nahi hona chahiye**.

Tumhare hisse mein dukaan ka purana code hai. Usme `GiftWallet`, `RechargeWallet` ka child hai aur recharge karne par exception phenkta hai. Jab tak kisi ne koshish nahi ki, sab theek tha.

Ab tumhari classes ke aas paas ka program bonus deta hai: wo har `Rechargeable` wallet par `recharge` call karta hai, aur jo wallet exception phenke uske liye `broken` print karta hai. Sahi classes ke saath `broken` kabhi print nahi hota. Tum apni aur classes jod sakte ho.
