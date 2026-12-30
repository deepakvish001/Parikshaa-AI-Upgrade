**Ek class `Controller` likho jisse housing society ke `n` water pump controllers vote se ek leader chunein.**

Program `Controller(me, n, disk, send)` banata hai. Controllers ke number 0 se shuru hote hain; `me` apna number hai. `disk` ek dict hai jisme `term` (shuru me 0) aur `voted` (shuru me `None`) hain. Crash ke baad sirf `disk` bachti hai: program tab usi ke saath naya `Controller` banata hai. Isi dict me badlaav karo, nayi dict mat banao.

Ek attribute `state` rakho: `"follower"` (crash ke baad bhi), `"candidate"` ya `"leader"`. Bhejne ke liye `send(to, message)` call karo. **"Sabko"** ka matlab hai baaki saare controllers, number ke badhte kram me.

`wake()` tab call hota hai jab controller kaafi intezaar kar chuka ho:

- Leader sabko `("lead", term)` bhejta hai.
- Follower ya candidate `term` me 1 jodta hai, candidate banta hai, `voted` ko `me` karta hai, aur sabko `("ask", term)` bhejta hai.

`receive(sender, message)` ko ek message milta hai. **Sabse pehle, message kisi bhi type ka ho:** agar uska term `t`, `term` se bada hai, to `term` ko `t` aur `voted` ko `None` karo, aur follower bano. Phir uske type ke hisaab se:

- `("ask", t)`: hamesha `("vote", term, yes)` wapas bhejo. `yes` tab `True` hai jab `t`, `term` ke barabar ho aur `voted`, `None` ya `sender` ho; tab `voted` ko `sender` karo. Warna wo `False` hai.
- `("vote", t, yes)`: ye vote tabhi gino jab tum candidate ho, `t`, `term` ke barabar ho aur `yes` `True` ho. Har controller ka vote sirf ek baar gino, aur apna vote bhi. Naye term me ginti phir se shuru hoti hai. Jaise hi `n` ke aadhe se zyada ho jaayein, leader bano aur sabko `("lead", term)` bhejo.
- `("lead", t)`: agar `t`, `term` ke barabar hai aur tum candidate ho, to follower bano. Hamesha `("heard", term)` wapas bhejo.
- `("heard", t)`: iske aage kuch nahi karna.

Hamesha apna `term` bhejo, wo jo upar ke pehle kadam ke baad hai. Messages der se, dobara, kisi bhi kram me, ya kabhi nahi aa sakte. Crash kisi bhi call ke baad ho sakta hai, isliye call khatam hote hi `disk` sahi honi chahiye.

**Java, C++ aur JavaScript me.**

- Java: message ek `Message` hai jisme `kind()`, `term()` aur `yes()` hain. Bhejne ke liye `send.accept(to, new Message("ask", term))`, vote ke liye `new Message("vote", term, yes)`. `disk` me `disk.term` aur `disk.voted` hain; `None` yahan `null` hai. `state` `State.FOLLOWER`, `State.CANDIDATE` ya `State.LEADER` hai.
- C++: message ek `Message` hai jisme `kind`, `term` aur `yes` hain. Bhejne ke liye `send(to, Message{"ask", term})`, vote ke liye `Message{"vote", term, yes}`. `disk` ko `Disk&` ki tarah rakho, copy mat banao; `disk.voted` ek `optional<int>` hai aur `None` yahan `nullopt` hai. `state` `State::FOLLOWER`, `State::CANDIDATE` ya `State::LEADER` hai.
- JavaScript: message ek array hai, `["ask", term]` ya `["vote", term, yes]`. `disk` ek object hai jisme `disk.term` aur `disk.voted` hain; `None` yahan `null` hai.
- C++: `Disk& disk` ko reference ki tarah rakho, jaise constructor ko milta hai. Copy ek alag object hoga.
