**`Once`, `Every` aur `RoomBooker` classes likho**, ek office ke liye jo apne meeting rooms ek din ya ek saath kai dinon ke liye book karta hai.

`Repeat` interface diya hua hai. Uska ek method `days(first)` us booking ke din return karta hai jo din `first` se shuru hoti hai, badhte kram mein. Program ke paas apna ek repeat hai, `Rota`. List repeat ki hoti hai: `Rota` agli baar wahi list dobara bharta hai.

- `Once()`: sirf din `first`.
- `Every(gap, times)`: `times` din, har ek pichhle se `gap` din baad; pehla `first` hai.
- `RoomBooker()` bina rooms ke shuru hota hai.
  - `addRoom(room)`: true, ya false jab wo naam pehle se ho.
  - `book(room, repeat, first, start, end)`: repeat ke **har** din minute `start` se minute `end` tak room book karta hai. Booking ka number return karta hai: `1`, `2`, `3` aur aage. Agar room pata nahi, ya kisi ek din bhi bhara hai, to kuch bhi book nahi hota aur jawab `0` hai. Mana hui call koi number kharch nahi karti.
  - `skipDay(number, day)`: booking se ek din nikaalta hai aur us din room khaali karta hai. False jab aisi booking na ho ya uske paas wo din (ab) na ho.
  - `cancel(number)`: booking ke saare bache din nikaalta hai aur unki ginti return karta hai. `0` jab koi din na bacha ho, ya aisi booking na ho.
  - `busy(room, day)`: `start-end#number` texts ki list, `start` ke kram mein. Anjaan room ke liye khaali.
  - `free(day, start, end)`: un rooms ke naam jo poore samay khaali hain, jodne ke kram mein.

Jo booking `600` par khatam hoti hai aur jo `600` par shuru hoti hai, wo takraati nahi.

Python mein methods `add_room` aur `skip_day` hain; baaki ke naam wahi hain.
