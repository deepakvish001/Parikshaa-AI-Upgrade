**Purane booking script ko domain, storage aur output mein baanto**, taaki niyam chhue bina storage badla ja sake.

Purana script starter mein tumhare hisse mein hai: ek class jiski apni list hai, aur jo lines bhi banati hai.

Diya hua hai `Booking(id, room, start, end)`, poore ghanton mein, aur do interfaces:

- `BookingStore`: `add(booking)`, `remove(id)` aur `all()`. `all()` bookings ki list **kisi bhi kram mein** return karta hai; us list ko badalne se store kabhi nahi badalta.
- `Output`: `line(text)` ek line likhta hai.

Likho:

- `MemoryStore()`, ek `BookingStore` jo khaali shuru hota hai. Anjaan id remove karne se kuch nahi hota.
- `BookingDesk(store)`, yaani niyam. Wo words return karta hai aur kuch nahi likhta. Jab mana kare tab kuch nahi badalta. Checks isi diye hue kram mein hote hain.
  - `book(id, room, start, end)`: `start` `end` se kam na ho to `bad-time`, id kisi bhi room mein istemal ho rahi ho to `same-id`, time usi room ki kisi booking se takraye to `clash`, warna `booked`. Booking us ghante par shuru ho sakti hai jis par doosri khatam hoti hai.
  - `move(id, start, end)`: booking ko usi room mein naya time deta hai: `unknown`, `bad-time`, `clash`, warna `moved`. Uska apna purana time clash nahi hai.
  - `cancel(id)`: `unknown` ya `cancelled`.
  - `day(room)`: us room ki bookings, `start` ke kram mein.
- `BookingScreen(desk, output)`: `book`, `move` aur `cancel` wahi values lete hain jo desk mein hain, usse ek baar poochte hain aur ek line likhte hain, `g1 booked`: id aur word. `day(room)` har booking ke liye `hall 9-11 g1` line likhta hai, ya ek bhi na ho to `hall free`. Saari lines `output` se jaati hain.

Program doosra store laata hai, `RowStore`. Wo text ki rows rakhta hai, har `all()` par naye `Booking` objects banata hai aur unhe alag kram mein deta hai. Do desk ek hi store par ek saath kaam kar sakte hain, isliye desk khud koi booking na rakhe.
