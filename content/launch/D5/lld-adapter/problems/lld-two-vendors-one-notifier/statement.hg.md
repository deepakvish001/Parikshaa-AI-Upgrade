**`SmsNotifier`, `ChatNotifier` aur `AlertDesk` classes likho**, taaki do bilkul alag vendors desk ko ek jaise dikhen.

`Notifier` interface diya hua hai: `send(to, text)` `sent`, `bad-address`, `busy` ya `failed` deta hai. Dono vendor classes bhi di hui hain aur badli nahi ja sakti.

`SmsNotifier(vendor)` `SmsVendor` ke saath chalta hai. Uska `submit(text, numbers)` numbers ki **list** leta hai, har ek ke aage `+91`, aur ek poora number deta hai: 0 se upar `sent` hai, `-1` `bad-address`, `-2` `busy`, baaki sab `failed`. `to` bina `+91` ke aata hai. Ek `send` ek hi `submit` karta hai.

`ChatNotifier(vendor)` `ChatVendor` ke saath chalta hai:

- `open(user)` session number deta hai; `user` waisa hi `to` hai. Phir `push(session, text)`, phir `close(session)`.
- `open` aur `push` `ChatError` throw kar sakte hain. Uska `code` text hai: `no-user` `bad-address` hai, `slow-down` `busy` hai, baaki sab `failed`. Kuch throw na ho to `sent`.
- **Har khula session theek ek baar close hota hai**, tab bhi jab `push` throw kare. `open` throw kare to close karne ko kuch nahi. Koi `ChatError` `send` se bahar nahi jaata.

`AlertDesk()` khaali shuru hota hai:

- `addNotifier(notifier)` ek ko aakhir mein jodta hai. Wahi vendor do baar bhi jud sakta hai.
- `alert(to, text)` isi kram mein notifiers ko try karta hai aur pehle `sent` par rukta hai. Wo `sent` deta hai, warna aakhri try kiye hue ka jawab. Khaali desk `failed` deta hai.

Program apna teesra `Notifier` bhi jodta hai, `LetterBox`. Python mein method `add_notifier` hai.
