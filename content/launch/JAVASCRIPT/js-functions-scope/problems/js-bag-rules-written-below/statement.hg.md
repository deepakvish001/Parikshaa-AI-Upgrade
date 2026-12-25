Sorting room mein har letter uske PIN text ke hisaab se ek bag mein jaata hai.

**Function `bagFor(pin)` likho.** `pin` ek string hai. Sahi PIN mein theek chhe digits hote hain aur wo `0` se shuru nahi hota. Galat PIN `RETURN` mein jaata hai. Sahi PIN apne pehle digit se jaata hai: `1` ya `2` to `NORTH`, `3` ya `4` to `WEST`, `5` ya `6` to `SOUTH`, `7` ya `8` to `EAST`, `9` to `ARMY`.

Ek pech hai. Tumhare code ke aas paas ka program `main()` ko **apni sabse pehli line par** call karta hai, aur `main` `bagFor` ko tab call karta hai jab program abhi us jagah se upar hai jahan tum likhte ho. Tumhara function, aur use jo bhi chahiye, us waqt chalne layak hona chahiye. Baaki lines tum badal nahi sakte.
