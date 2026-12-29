**`Bus`, `Truck`, `Van` aur `Hub` classes likho.** Hub gaadiyon ko log, saamaan aur power deta hai, aur har gaadi se sirf wahi maangta hai jo wo kar sakti hai.

Har gaadi ek `Vehicle` hai jiske paas `name()` hai. Iske alawa gaadi ke paas teen capabilities mein se koi bhi ho sakti hai, har ek apna alag interface hai. Har method jitna le sakta hai leta hai aur batata hai **kitna liya**, 0 se lekar jitna diya gaya tha wahan tak:

- `Seats`: `board(people)`
- `Cargo`: `load(kilos)`
- `Charges`: `charge(units)`

Tumhari gaadiyan:

- `Bus(name, seats)` ke paas `Seats` hai. Jab tak seat khaali hai log leti hai.
- `Truck(name, kilos)` ke paas `Cargo` hai. Kul `kilos` hone tak saamaan leta hai.
- `Van(name, places, units)` ke paas teeno hain. **Log aur saamaan places baant-te hain**: ek place mein ek insaan ya 20 kilo tak. Har `load` ek nayi place se shuru hota hai, aur jo place shuru ho gayi wo khatam maani jaati hai. `charge` tab tak power leta hai jab tak kul `units` na le liye hon.

`Hub()` khaali shuru hota hai:

- `arrive(vehicle)`: true, ya false jab is naam ki gaadi pehle se yahan ho.
- `leave(name)`: true jab wo yahan thi aur ab chali gayi, warna false. Dobara aaye to sabse aakhir mein khadi hoti hai.
- `seatPeople(n)`, `loadGoods(n)`, `givePower(n)`: `n` un gaadiyon ko offer karo jinke paas wo capability hai, aane ke kram mein. Har ek se ek baar poochha jaata hai aur use wo sab offer hota hai jo abhi bacha hai. **Jab kuch nahi bacha, aage kisi gaadi se nahi poochha jaata.** Jo bach gaya wo return hota hai.
- `whoCan(what)`: `what` `board`, `load` ya `charge` hai. Is capability wali gaadiyon ke naam deta hai, aane ke kram mein, bhari hui hon tab bhi.

Program ki apni gaadiyan bhi hain, jinke paas capabilities ke doosre mel hain. JavaScript mein gaadi ke paas capability tab hai jab uske paas uska method ho.

Python mein methods ke naam `seat_people`, `load_goods`, `give_power` aur `who_can` hain.
