## Samasya

**Har company ke codes ko billing ke niyamon se bahar nikaalo.**

```text
Input            Output
7                swift rent 5000: 96
use swift        swift rent 5000: 0
next 2 96 0      paid
charge rent 50   already
charge rent 50   swift milk 800: 51
next 1 51        refused
charge milk 8    50
collected
```

Code 96 `TRY_LATER` ban jaata hai, isliye core phir poochti hai aur 0 paati hai. Uske baad bill paid hai aur dobara nahi jaata. Code 51 ek hi call ke baad refused hai.

## Samasya samjho

- `PayResult` mein teen words hain kyunki `Billing` teen hi kaam kar sakti hai. Zyada codes ka matlab zyada words nahi.
- Paise aur ulte arguments companies ki aadat hain, isliye wo gate classes mein rehte hain.
- Teen koshish ka niyam billing ka niyam hai. Ek baar likha hai aur har gate par chalta hai.

> **Note:** Interface ko core ne shape diya hai, kisi company ne nahi. Library ko chhupane aur sirf uska naam badalne mein yahi farak hai.

## Hal tak pahuncho

### Example 1: hostel ka mess jo do tarah se paisa leta hai

30 ke bill par BankPost pehle busy, phir done bolta hai. Gate `TRY_LATER`, phir `PAID` deta hai. Core 30 ginti hai aur busy word kabhi nahi dekhti.

**Kyun ye example?** Ek chhota charge do baar border paar karta hai, aur us paar sirf teen words aate hain.

### Brute force

`Billing` mein BankPost ke codes ka ek aur `if` jodo. Aaj chal jaata hai. Par teen koshish ka niyam har company ke liye copy hota hai, aur `CashDesk` ke paas to codes hain hi nahi.

### Optimal

Har company ki ek gate class use uske tareeke se call karti hai aur jawab badalti hai. `Billing` `pay` par zyada se zyada teen baar loop karti hai aur bill ko sirf `PAID` ke baad likhti hai.

```text
     Billing ------------> «interface» PaymentGate
  charge, collected        pay(bill, amount): PayResult
                             ^          ^          ^
                             |          |          |
                    SwiftPayGate  BankPostGate  CashDesk
                             |          |       (the program's)
                             v          v
                         SwiftPay    BankPost
                       charge(...)   post(...)
```

## Code likho

Ek `Billing` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a charge hai aur extra space O(b) hai.

Aam galti: Code ko aage jaane dena, jaise gate jo 91 hi return kare. Phir core ko wahi table jaanni padti hai, aur interface kuch nahi bachata.

**Border par translate karo, aur core ko apne words bolne do.**
