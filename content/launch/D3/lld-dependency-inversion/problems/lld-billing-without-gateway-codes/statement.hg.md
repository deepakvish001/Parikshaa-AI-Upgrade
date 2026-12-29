**`Billing` ko aise saaf karo ki wo kisi bhi payment company ke saath chale, aur wo do classes likho jo companies se baat karti hain.**

Aaj `Billing` SwiftPay company ke codes padhti hai. Ab BankPost judta hai, aur program ka apna bhi ek gate hai, `CashDesk`.

Diya hua hai `PaymentGate` interface, `pay(bill, amount)` ke saath, `amount` rupaye mein, aur uske teen jawab `PayResult`: `PAID`, `TRY_LATER`, `REFUSED`. Companies ki libraries bhi di hui hain, jinhe tum badal nahi sakte:

- `SwiftPay`: `charge(ref, paise)` ek number deta hai. `0` matlab paid, `91` aur `96` matlab baad mein koshish karo, baaki har number refused. Wo **paise** mein ginta hai.
- `BankPost`: `post(rupees, ref)` ek word deta hai. `done` matlab paid, `busy` aur `offline` matlab baad mein koshish karo, baaki har word refused.

`ref` bill ka naam hai. Tumhe likhna hai:

- `SwiftPayGate(api)` aur `BankPostGate(api)`: dono `PaymentGate` hain. Ek `pay` company ko theek ek call karta hai aur uske jawab ko `PayResult` mein badalta hai.
- `Billing(gate)`:
  - `charge(bill, amount)` ek word deta hai:
    - `already` jab isi `Billing` ko is bill ka paisa pehle mil chuka hai. Gate se nahi poochte.
    - `paid` jab gate `PAID` bole.
    - `refused` jab wo `REFUSED` bole. Usse dobara nahi poochte.
    - `TRY_LATER` ke baad turant phir poochte hain, par ek `charge` mein zyada se zyada `3` baar. Teesra jawab bhi `TRY_LATER` ho to `later` return hota hai.
  - `collected()` paid amounts ka jod deta hai.

Jo bill `refused` ya `later` raha, use phir charge kar sakte hain. Har `Billing` bina kisi paid bill ke shuru hoti hai.
