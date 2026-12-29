**`NoPlugin`, `Slot` aur `Till` classes likho**, taaki dukaan ka till kisi bhi plug-in ke saath chale, aur bina plug-in ke bhi, ye kabhi pooche bina ki koi laga hai ya nahi.

Interface `Plugin` diya hua hai:

- `name()` plug-in ka naam return karta hai.
- `change(amount)` bikri ka daam rupayon mein leta hai aur return karta hai ki customer kitna dega.
- `told(paid)` bikri ke baad call hota hai; kuch return nahi karta.

Tum likhoge:

- `NoPlugin()`, aisa plug-in jo kuch nahi karta: naam `none` hai, customer poora `amount` deta hai, aur `told` ka koi asar nahi.
- `Slot()` mein hamesha theek ek plug-in hota hai, shuru mein `NoPlugin`.
  - `put(plugin)` plug-in lagata hai aur jo pehle laga tha use return karta hai. `null` lagane se slot khaali hota hai, yaani uske baad usme `NoPlugin` hota hai.
  - `take()` slot ko isi tarah khaali karta hai aur jo plug-in laga tha use return karta hai.
  - `current()` slot ka plug-in return karta hai. **Teeno mein se koi kabhi `null` return nahi karta.**
- `Till(slot)`; kai till ek hi slot baant sakte hain.
  - `sell(amount)` slot mein **abhi** lage plug-in se `change(amount)` poochta hai, jawab ko takings mein jodta hai, `told` ko wahi jawab deta hai aur use return karta hai.
  - `takings()` is till ko mile saare paise ka jod return karta hai.

Ek bikri ek hi plug-in ki hai: jo `sell` shuru hote waqt slot mein tha. Plug-in `change` ke andar khud ko slot se nikaal sakta hai, tab bhi `told` usi ko call hota hai.

`null` ko Python mein `None` aur C++ mein `nullptr` kehte hain.
