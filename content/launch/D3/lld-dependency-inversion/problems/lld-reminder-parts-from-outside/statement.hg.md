**`ReminderService` ko aise badlo ki wo time, bhejna aur rakhna, teeno bahar se le.**

Editor wali service apne minute khud ginti hai, apni list rakhti hai aur khud print karti hai. Isliye use koi test nahi kar sakta, aur restart par saare reminders kho jaate hain.

Teen interfaces aur `Reminder` class (`id`, `due`, `who`, `text`) diye hue hain:

- `Clock`: `now()` abhi ka minute deta hai.
- `Sender`: `send(who, text)` ek baar koshish karta hai aur message pahuncha to true deta hai.
- `ReminderStore`:
  - `add(due, who, text)` reminder rakhta hai aur uski id deta hai: `1`, `2`, `3` aur aage.
  - `waiting()` rakhe hue reminders id ke kram mein deta hai. Har call par list nayi hoti hai.
  - `remove(id)` ek ko nikaalta hai aur true deta hai, ya wo id na ho to false.

`ReminderService(clock, sender, store)` likho:

- `remind(who, minutes, text)` ek reminder rakhta hai jo abhi se `minutes` baad due hai, aur uski id deta hai. Time isi call par clock se aata hai.
- `cancel(id)` true deta hai agar reminder abhi waiting tha aur ab hat gaya, warna false.
- `tick()` har us waiting reminder ko bhejne ki koshish karta hai jiska `due` abhi tak ka hai, sabse pehle wala `due` pehle, barabar ho to chhoti id pehle. Har ek ki ek hi koshish. Pahunch gaya to store se nikal jaata hai. Nahi pahuncha to rehta hai aur agle `tick()` par phir koshish hoti hai. Return: kitne pahunche.

Bhejne mein minute lag sakte hain, aur tab tak ghadi chalti rehti hai. **`tick()` clock ko ek hi baar padhta hai, kuch bhi bhejne se pehle.** Usi store par bani nayi service ko purani ke reminders aage chalane hain.
