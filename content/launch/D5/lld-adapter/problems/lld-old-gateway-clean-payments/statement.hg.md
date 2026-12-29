**`GatewayPayments` class likho**, jo purani payment class ko saaf interface `Payments` ke peeche chhupati hai.

Purani class `OldGateway` di hui hai aur badli nahi ja sakti. Uska method `doTxn(amount, order)` rakam **paise** mein leta hai, theek 8 digits ke text ki tarah jisme aage zero hote hain, aur ek code text mein deta hai:

- `00` paisa mil gaya
- `51` paise kam hain
- `94` ye order pehle hi pay ho chuka
- `91` busy, kuch nahi hua
- koi aur code: kuch gadbad hui, paisa nahi kata

`GatewayPayments(gateway)` ek `Payments` hai:

- `pay(order, rupees)` ek shabd deta hai:
  - `bad-amount` jab `rupees` 1 se 99999 tak na ho. Gateway ko call nahi hota.
  - warna wo gateway ko call karta hai. `91` par wahi values lekar phir call karta hai, par ek `pay` mein **zyada se zyada 3 calls**.
  - Aakhri code shabd tay karta hai: `00` par `paid`, `51` par `no-money`, `94` par `already-paid`, `91` par `try-later`, baaki har code par `failed`.
- `collected()` is object ke un saare `pay` calls ke rupaye deta hai jinka jawab `paid` tha.

Yaani 125 rupaye gateway ko `00012500` bankar jaate hain. Har shop ka apna gateway aur apna `GatewayPayments` hai; wo aapas mein milne nahi chahiye.

Python mein purana method `do_txn` hai.
