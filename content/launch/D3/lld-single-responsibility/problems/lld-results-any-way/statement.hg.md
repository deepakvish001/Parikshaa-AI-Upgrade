**Bhejne ka kaam `Student` se nikalo aur `ResultOffice` ko result kai raaston se bhejne do.**

Starter mein `Student` marks rakhta hai aur SMS bhi khud likhta aur bhejta hai. Office ke paas sirf ek phone hai. Ab school ke paas SMS, mail aur notice board hai, aage aur bhi aayenge.

`Way` interface diya hua hai. Usme ek method hai, `deliver(text)`. Text pahunch gaya to wo `true` deta hai, aur ye raasta mana kare to `false`. Raaste program ke paas hain; tum koi nahi likhte.

- `Student(name)` marks jaanta hai, bhejne ke baare mein kuch nahi.
  - `name()` naam deta hai.
  - `addMark(subject, mark)`: usi subject ka doosra mark pehle ki jagah le leta hai.
  - `average()`: subjects ka average, neeche round karke, bina marks ke `0`.
  - `passed()`: `true` jab kam se kam ek mark ho aur koi mark `35` se kam na ho.
- `ResultOffice()` bina raaste ke shuru hota hai.
  - `addWay(way)` ek raasta jodta hai. Kai ho sakte hain, ek hi kism ke bhi.
  - `send(student)` text **har** raaste ko ek baar deta hai, jodne ke kram mein, aur batata hai kitno ne pahunchaya. Jo raasta mana kare wo agle ko nahi rokta. Bina raaste ke jawab `0` hai.

Text mein naam, average aur `pass` ya `fail` hota hai, jaise `asha 72 pass`, aur wo bhejte waqt ke marks se banta hai.

Program do office chalata hai, `day` aur `night`. Har ek ke apne raaste hain.

Python mein methods ke naam `add_mark` aur `add_way` hain.
