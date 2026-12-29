**Chalte hue `CarPark` ko charging points aur passes ke saath badhao**, aur pehle do passes likho, `PeriodPass` aur `MinutesPass`. Tumhare editor ka code cars park karna aur ghante ki fee lena pehle se jaanta hai.

Jo aaj chalta hai aur waisa hi rehna chahiye:

- Slots ke number `1` se `slots` tak hain. Car wo sabse chhota khaali number leti hai jo use mil sakta hai.
- `enter(plate, needsCharger, now)` slot deta hai, ya `0` jab car pehle se andar ho ya slot na mile.
- `fee(plate, now)` batata hai ki car abhi nikle to kitna degi, aur **kuch nahi badalta**. `leave(plate, now)` wahi number deta hai aur slot khaali karta hai. Jo car andar nahi uske liye dono `-1` dete hain.
- `free()` saare khaali slots ke number deta hai, chhota pehle.
- `60` minute ka har shuru hua ghanta `rate` ka hai; `0` minute ka `0`.

Jo naya hai:

- `CarPark(slots, charging, rate, unitPrice)`: list `charging` wale slots mein charger hai.
- Jis car ko charger chahiye wo sirf charger wala slot leti hai. Baaki cars bina charger wala slot leti hain, aur charger wala tabhi jab doosra koi khaali na ho.
- `charge(plate, units)` is stay mein current ke units jodta hai: car andar na ho ya uske slot mein charger na ho to `false`. Fee mein upar se `units` × `unitPrice` judta hai.
- `Pass` interface diya hua hai. `minutesToPay(from, to)` batata hai ki `from` se `to` tak ki stay ke kitne minutes ka paisa abhi dena hai; shuru hue ghante inhi par gine jaate hain. Wo sirf jawab deta hai. `stayed(from, to)` pass ko ek baar batata hai ki car is stay ke baad nikal gayi.
- `PeriodPass(first, last)`: `first` se `last` ke theek pehle tak ke minutes free hain.
- `MinutesPass(minutes)` mein prepaid minutes hain. Stay unhe kharch karti hai; unse aage ke minutes ka paisa dena hota hai.
- `setPass(plate, pass)` car ko purane ki jagah naya pass deta hai, car andar ho ya na ho. Fee poochhte waqt jo pass hai wo poori stay par lagta hai. **Kai cars ek hi pass object baant sakti hain.** Current ka paisa koi pass nahi deta.

Program ke paas apna ek pass hai, `FreeStays`.

Python mein methods ke naam `minutes_to_pay` aur `set_pass` hain.
