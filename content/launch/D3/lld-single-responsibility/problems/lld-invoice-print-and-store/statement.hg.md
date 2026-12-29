**Ek busy class ko `Invoice`, `PaperPrinter` aur `InvoiceStore` mein baanto**, taaki har ek ka ek hi kaam ho.

Starter mein `Invoice` akela hi hisaab karta hai, text likhta hai aur use store karta hai. Ab dukaan ko doosra text chahiye, ek chhota SMS, aur har tarah ke text ka apna store. Kaam alag alag karo. Jo purane methods ab koi call nahi karta, unhe hata sakte ho.

`Item` (`name`, `price`, `quantity` ke saath) aur interface `Printer` diye hue hain. `Printer` mein ek method hai, `text(invoice)`.

- `Invoice(number)` bina item ke shuru hota hai.
  - `addItem(name, price, quantity)` end mein ek item jodta hai.
  - `number()` uska number deta hai, `items()` uske items ki list, jodne ke kram mein.
  - `total()` `price × quantity` ka jod deta hai.
- `PaperPrinter()` ek `Printer` hai. Uska text aisa dikhta hai: `bill 7: tea 2x10, bun 1x15 = 35`: har item ka naam, quantity, `x` aur price. Bina item ke `bill 7: empty = 0`.
- `InvoiceStore(printer)` wahi text rakhta hai jo **use diya gaya printer** banata hai.
  - `save(invoice)` text ko waisa rakhta hai jaisa wo abhi hai. Baad mein jode items use nahi badalte. Wahi number dobara save karne par purana text badal jaata hai.
  - `find(number)` rakha hua text deta hai, ya `none`.

Program ke paas apna ek printer hai, `SmsPrinter`, aur wo do store ek saath chalata hai: ek paper ka, ek SMS ka. Jo ek store mein hai wo doosre mein nahi hota.

Python mein method ka naam `add_item` hai.
