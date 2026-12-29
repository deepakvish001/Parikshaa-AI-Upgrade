**`Desk` aur `Parcel` ko saaf karo**, taaki desk item ko sirf aage badhne ko kahe aur item khud tay kare ki wo badh sakta hai ya nahi.

Tumhare editor mein desk parcel ka label, seal aur route dekhta hai, faisla karta hai aur jagah khud badalta hai; wahi lines do baar likhi hain. Ab customs ka ek niyam aaya hai, aur aise items bhi jo parcel nahi hain.

`Movable` interface diya hua hai: `moveOn()` ek jagah aage jaata hai aur true return karta hai, ya kuch nahi badalta aur false return karta hai; `place()` abhi ki jagah return karta hai.

`Parcel(route)` ek `Movable` hai. `route` do ya zyada jagahon ki list hai; parcel pehli jagah se shuru hota hai, khula aur bina label ke. Caller baad mein wo list badle to parcel par asar nahi padna chahiye.

- `stickLabel()` label lagata hai, hamesha ke liye.
- `close()` parcel band karta hai aur true return karta hai; bina label ke wo khula rehta hai aur false return karta hai. Band parcel band hi rehta hai: true.
- `open()` use kholta hai.
- `moveOn()` tabhi chalta hai jab parcel band ho aur aakhri jagah par na ho. **`customs` pahunchne par wo khul jaata hai**, isliye aage badhne se pehle use phir band karna padta hai.

`Desk()`:

- `take(name, item)` koi bhi `Movable` rakhta hai aur true return karta hai; naam pehle se ho to false, bina badlaav ke.
- `send(name)` is item ko **ek baar** badhne ko kehta hai aur uska jawab return karta hai; anjaan naam par false.
- `sendAll()` har item ko ek baar kehta hai, usi kram mein jisme wo aaye, aur jo naam aage badhe unki list return karta hai.
- `moved()` batata hai ki dono tareekon se kul kitni baar item aage badhe.
- `where(name)` item ki jagah return karta hai, ya `unknown`.

Program ke paas apna `Movable` hai, `Envelope`: uska na label hai na seal, aur aakhri jagah tak wo har pehli baar mana karta hai aur doosri baar badhta hai.

Python mein naam `move_on`, `stick_label` aur `send_all` hain. C++ mein route caller ki list ke `shared_ptr` ke roop mein aata hai.
