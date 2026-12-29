Ek ice cream company ki deewar par ek board hai: har refrigerated truck ka darwaza khula hai ya nahi, aur andar kitni thand hai. Guard ek truck ki taraf daud kar gaya jiska darwaza board par "open" tha. Wo band tha, aur ek ghante se band tha.

Messages do mobile networks se aate hain, isliye purana message naye ke **baad** bhi aa sakta hai. Truck ka box apne messages par number lagata hai, `n` = 1, 2, 3, … Box restart hota hai to `n` phir 1 se shuru hota hai, par tab `boot`, yaani restart ki ginti, ek badh jaati hai. Isliye ek truck ke do messages mein naya wo hai jiska `boot` bada ho; `boot` same ho to jiska `n` bada ho.

**`board(messages)` likho.** `messages` list usi kram mein hai jis kram mein messages hum tak pahunche. Har ek dict hai jisme `truck`, `boot`, `n`, `door` (`"open"` ya `"shut"`) aur `temp` (degree, ya `None` jab sensor ne kuch nahi diya) hain.

Ek dict return karo jisme har truck ki ek entry ho:

- `door` aur `temp` uske **sabse naye** message se, bilkul waise jaise wahan likhe hain, `None` bhi;
- `late`: uske kitne messages aate waqt board par dikh rahe message se **naye nahi** the. Jo message doosri baar aaye, same `boot` aur `n` ke saath, wo naya nahi hai.
