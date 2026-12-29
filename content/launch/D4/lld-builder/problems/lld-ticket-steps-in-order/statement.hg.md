**`FromStep`, `ToStep`, `DateStep` aur `OptionStep` classes likho**, taaki ticket sirf ek hi kram mein maanga ja sake: kahan se, kahan tak, kis din, aur phir options.

Har step ke paas sirf wahi methods hain jinka us waqt matlab hai, aur har method agla step return karta hai:

- `FromStep()` shuruaat hai. `leaveFrom(city)` ek `ToStep` return karta hai.
- `ToStep`: `goTo(city)` ek `DateStep` return karta hai. Jis city se chale hain wo mana hai: Python mein `ValueError`, Java mein `IllegalArgumentException`, C++ mein `invalid_argument`, JavaScript mein `Error`.
- `DateStep`: `onDay(day)` ek `OptionStep` return karta hai.
- `OptionStep`: `seat(kind)`, `meal(kind)` aur `passenger(name)` ek `OptionStep` return karte hain, kisi bhi kram mein aur jitni baar chaaho. Seat aur meal mein aakhri call chalti hai; `passenger` naam jodta hai. `build()` `Ticket` return karta hai. Bina call ke seat `sleeper` hai, meal `none` hai aur koi naam nahi hai.

`Ticket(from, to, day, seat, meal, passengers)` class di hui hai. Program sirf `FromStep()` banata hai, isliye baaki constructors tumhari marzi ke hain.

**Step kabhi nahi badalta.** Har method apne step ko waisa hi chhodta hai aur naya return karta hai. Isliye step ko rakha ja sakta hai, aur do tickets ek hi step se aage badh sakte hain bina ek doosre ko chhede.

Kisi step ke paas doosre step ke methods nahi hone chahiye: program call karne se pehle method, ya class, poochta hai.

Python mein naam `leave_from`, `go_to` aur `on_day` hain.
