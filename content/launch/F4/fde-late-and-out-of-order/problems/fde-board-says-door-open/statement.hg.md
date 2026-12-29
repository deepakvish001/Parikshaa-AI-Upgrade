Har truck ke darwaze ka sabse naya haal aur temperature nikaalo, un messages se jo kram ke bina aa sakte hain.

Ek ice cream company apne refrigerated trucks ek board par dekhti hai. Board ne ek darwaza "open" dikhaya jo ek ghante se band tha, kyunki purana message naye ke **baad** aaya.

Truck ka box apne messages par number lagata hai, `n` = 1, 2, 3, … Restart ke baad `n` phir 1 se shuru hota hai, aur `boot`, yaani restart ki ginti, ek badh jaati hai. Do messages mein naya wo hai jiska `boot` bada ho; `boot` same ho to jiska `n` bada ho.

**`board(messages)` likho.** `messages` usi kram mein hain jis mein hum tak pahunche. Har ek dict hai jisme `truck`, `boot`, `n`, `door` (`"open"` ya `"shut"`) aur `temp` (degree, ya `None` jab sensor ne kuch nahi diya) hain.

**Ek dict return karo** jisme har truck ki ek entry ho:

- `door` aur `temp` uske **sabse naye** message se, bilkul waise jaise wahan likhe hain, `None` bhi;
- `late`: uske kitne messages aate waqt board par dikh rahe message se **naye nahi** the. Same `boot` aur `n` wala dobara aaya message naya nahi hai.
