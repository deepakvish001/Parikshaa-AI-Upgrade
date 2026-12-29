**Project dashboard ko saaf karo**, taaki wo kaam ke kisi bhi hisse ko dekh sake aur number sirf usi hisse se maange.

Tumhare editor mein dashboard project se team, member aur task tak jaata hai aur sab khud jodta hai. Ab teams mein vendors bhi hain, jo tasks nahi dikhate, aur log ek akeli team ya member ko bhi dekhna chahte hain.

`Part` interface diya hua hai: `openTasks()`, `hoursLeft()` aur `lastDay()`. Teeno sirf khule tasks ginte hain; koi khula na ho to teeno `0` hain.

Ye chaar `Part` hain:

- `Task(hours, day)`: jab tak ghante bache hain tab tak khula; `day` uska aakhri din hai. `work(hours)` ghante kam karta hai, `0` se neeche kabhi nahi.
- `Member()` aur `Team()` khaali shuru hote hain. `add(part)` koi bhi `Part` andar daalta hai. Wo apne saare parts ke liye jawab dete hain: khule tasks ka jod, ghanton ka jod, **sabse baad wala** aakhri din.
- `Project(reserve)` team jaisa hai, par jab tak andar kuch khula hai `hoursLeft()` `reserve` ghante zyada hota hai.

`Dashboard()`:

- `watch(name, part)` ek `Part` board par lagata hai aur true return karta hai; naam pehle se ho to false, bina badlaav ke.
- `line(name)` return karta hai `<name> <open> open <hours> h day <day>`, kuch khula na ho to `<name> done`, aur jo naam board par nahi uske liye `unknown`.
- `busiest()` wo naam return karta hai jiske sabse zyada ghante bache hain, barabar ho to jo pehle lagaya gaya, aur kisi ke ghante na bache hon to `-`.

Jawab **abhi** ke hain: `add` aur `watch` ke baad bhi parts aur kaam aa sakte hain. Do teams mein rakha part dono mein gina jaata hai. Program ke paas apna `Part` hai, `Vendor`.

Python mein naam `open_tasks`, `hours_left` aur `last_day` hain.
