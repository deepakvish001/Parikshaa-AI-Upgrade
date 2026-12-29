## Samasya

**Ginne, likhne aur rakhne ko apni apni class do.**

```text
Input           Output
8               35
open 7          bill 7: tea 2x10, bun 1x15 = 35
item tea 10 2   sms 7: 2 items, 35 rupees
item bun 15 1   bill 7: tea 2x10, bun 1x15 = 35
total
paper
sms
save paper
find paper 7
```

Items 20 aur 15 ke hain, isliye total 35 hai. Dono printer ek hi invoice padhte hain, aur paper store wahi deta hai jo paper printer ne likha tha.

## Samasya samjho

- `Invoice` `number()`, `items()` aur `total()` dikhata hai. Use kisi text ka pata nahi.
- Printer invoice ko shabdon mein badalta hai aur kuch yaad nahi rakhta.
- Store bane hue text rakhta hai. Unme kaunse shabd hain, ye printer ka kaam hai.

> **Note:** Ek responsibility matlab badalne ki ek wajah, ek method nahi.

## Hal tak pahuncho

### Example 1: darzi ki dukaan ke do store

Bill 9 mein 300 ki ek shirt hai aur wo paper par save hota hai. Phir 5 ka button aata hai, aur bill SMS mein save hota hai. Paper store ab bhi 300 bolta hai, SMS store 2 items aur 305 rupees.

**Kyun ye example?** Dono store ke printer alag hain aur waqt bhi alag, aur koi doosre ko nahi chhedta.

### Brute force

Ek hi class rakho aur `smsText`, `saveSms` aur doosri shelf jod do. Aaj chal jaayega. Par har naye text aur har nayi jagah ke liye wahi class khulegi jo paise ginti hai, aur har baar ginti toot sakti hai.

### Optimal

`Invoice` sirf items rakhta hai aur jodta hai. `PaperPrinter` invoice ki dikhayi cheezon se line banata hai. `InvoiceStore` ko constructor mein printer milta hai, wo `save` mein use ek baar poochta hai aur jawab apne map mein rakhta hai. Naya text ab naya printer hai, aur baaki do classes waisi hi rehti hain.

```text
  Invoice                  «interface»
  addItem, number   <----   Printer   <------- InvoiceStore
  items, total      reads  text(invoice)  has  save, find
                            ^        ^
                            |        |
                   PaperPrinter    SmsPrinter (the program's)
```

## Code likho

Ek `Invoice` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k) for a command, k items hai aur extra space O(k) for a saved text hai.

Aam galti: Store ka apna `PaperPrinter` khud banana. Classes alag dikhti hain, par text kaisa dikhe ye ab bhi store tay karta hai, isliye SMS store use badle bina ban hi nahi sakta.

**Poocho ki badlaav kaun maang sakta hai; do alag log matlab do classes.**
