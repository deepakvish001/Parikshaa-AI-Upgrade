**`SeatMap` class likho**, ek hall ki seats, taaki jab bahut log ek hi seat ek saath book karein to exactly ek ko mile.

`Desk` interface diya hua hai: `allows(person)` batata hai ki ye insaan hall mein baith sakta hai ya nahi. Ye slow ho sakta hai.

- `SeatMap(seats, desk)`: seats ke naam, sab alag. Shuru mein har seat khaali hai.
- `book(seat, person)`: seat unknown ya bhari hui ho to `false` return karta hai aur desk se nahi poochta. Warna `desk.allows(person)` poochta hai. `false` par `false` return karta hai aur seat khaali rehti hai. `true` par seat is insaan ki ho jaati hai, aur `true` return hota hai.
- `cancel(seat, person)`: seat khaali karke `true` tabhi return karta hai jab wo isi insaan ke paas ho; warna `false`.
- `owner(seat)`: insaan ka naam, ya `""` jab seat khaali ya unknown ho.
- `freeSeats()`: khaali seats, usi kram mein jisme constructor ko mili thi.

**Saare methods bahut threads se ek saath call ho sakte hain.** Ek seat ke liye do logon ko kabhi `true` nahi milna chahiye, jab tak beech mein cancel na hui ho. Bahut threads ki bheed mein desk se ek se zyada baar poocha ja sakta hai.

Program kai hall banata hai. Do hall mein ek hi naam ki seats ka aapas mein koi lena dena nahi.
