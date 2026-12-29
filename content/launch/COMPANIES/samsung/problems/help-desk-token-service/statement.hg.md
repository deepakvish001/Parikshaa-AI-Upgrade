Har token ka number `id` hai, wo student `u` ka hai aur uski priority `p` hai. Class `Desk` banao jo ye commands chalaye:

- `ADD id u p`: naya waiting token. `OK`, ya `DUPLICATE` agar `id` wala token abhi wait kar raha hai.
- `CANCEL id`: waiting token hatao. `OK`, ya `MISSING` agar `id` wala koi token wait nahi kar raha.
- `BOOST id d`: priority me `d` jodo (negative ya 0 bhi ho sakta hai). Nayi priority print karo, ya `MISSING`. Boost hua token nayi priority me **sabse peeche** lagta hai.
- `SERVE`: sabse badi priority wala token hatao; barabar me jo us priority par sabse lambe samay se hai. Uska `id` print karo, ya `EMPTY`.
- `LEAVE u`: student `u` ke saare waiting tokens hat jaate hain. Kitne hate, print karo.

Token apni priority par `ADD` se ya aakhri `BOOST` se khada maana jaata hai. Serve ya remove ke baad wahi `id` dobara add ho sakta hai.

**Har command ka jawab alag line me print karo.** Starter commands padhta hai aur tumhari class call karta hai.
