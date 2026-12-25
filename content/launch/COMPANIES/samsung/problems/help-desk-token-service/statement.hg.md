College ka help desk token deta hai. Har token ka number `id` hai, wo student `u` ka hai aur uski priority `p` hai. Class `Desk` banao jo ye commands chalaye:

- `ADD id u p`: naya waiting token. `OK` print karo, ya `DUPLICATE` agar `id` wala token abhi wait kar raha hai.
- `CANCEL id`: waiting token hatao. `OK` print karo, ya `MISSING` agar `id` wala koi token wait nahi kar raha.
- `BOOST id d`: uski priority me `d` jodo (`d` negative ya 0 ho sakta hai). Nayi priority print karo, ya `MISSING`. Boost hua token apni nayi priority me **sabse peeche** lagta hai.
- `SERVE`: sabse badi priority wala token hatao; barabar priority me wo jo us priority par sabse lambe samay se khada hai. Uska `id` print karo, ya `EMPTY`.
- `LEAVE u`: student `u` ghar chala gaya, to uske saare waiting tokens hat jaate hain. Kitne hate, print karo.

Token apni priority par apne `ADD` se ya aakhri `BOOST` se khada hota hai. Serve ya remove hone ke baad wahi `id` dobara add ho sakta hai.

**Har command ka jawab ek alag line me print karo.** Starter commands padhta hai aur tumhari class ko call karta hai.
