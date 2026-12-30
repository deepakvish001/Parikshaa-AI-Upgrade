**Ek function `deliver` likho jo gaon ke booth se doodh ki ek reading head office bheje, aur jab faayda ho tab badhte hue intezaar ke baad phir koshish kare.**

Program har reading ke liye `deliver(call, sleep, jitter, base, cap, limit)` call karta hai. Saare samay poore milliseconds me hain.

- `call()` reading ko ek baar bhejta hai aur ek status lautata hai. Isme nakli ghadi par kuch samay lagta hai.
- `sleep(ms)` nakli ghadi par `ms` milliseconds intezaar karta hai.
- `jitter()` diya hua agla number lautata hai, 0 se 100 tak. Ise tabhi call karo jab tum intezaar karne wale ho, har intezaar ke liye theek ek baar.

**Calls.** Pehli call turant karo, bina intezaar ke. Pehli call ko milakar kul zyada se zyada `limit` calls karo. Apni aakhri call ka status lautao.

| status | matlab | aage kya |
|---|---|---|
| `ok` | reading save ho gayi | ruk jao |
| `busy` | office abhi bahut busy hai | phir koshish karo |
| `lost` | koi jawab nahi aaya | phir koshish karo |
| `wrong` | reading me hi galti hai | ruk jao |
| `barred` | is booth ko bhejne ki ijaazat nahi | ruk jao |

**Intezaar**, retry number `k` se pehle (pehle retry ke liye `k` 1 hai):

1. `full` hai `base` × 2^(`k` − 1), par `cap` se zyada kabhi nahi.
2. Intezaar hai `full` × `j` / 100, neeche ki taraf round karke, jahan `j` wo number hai jo `jitter()` ne diya.

Aakhri call ke baad intezaar mat karo, seedha status lautao. Intezaar 0 bhi ho sakta hai. Office ek reading ko ek hi baar save karta hai, isliye use dobara bhejne se nuksaan nahi hota.

**Java, C++ aur JavaScript me.**

- Java: teeno functions ko aise call karo: `call.get()`, `sleep.accept(ms)` aur `jitter.getAsInt()`. `deliver` class `Booth` ke andar hai. Status ko `equals` se compare karo.
- C++ aur JavaScript: inhe statement ki tarah hi call karo, `call()`, `sleep(ms)` aur `jitter()`. `ms` whole number hota hai: JavaScript me use khud round down karo.
