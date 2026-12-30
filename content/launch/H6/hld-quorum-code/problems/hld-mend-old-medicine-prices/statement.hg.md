**Dawa ki dukaanon ki ek chain ke liye class `Reader` likho: wo daam ke har read ka jawab pehle aaye replies se de, aur jis node ke paas purani copy nikle use theek kare.**

Har dawa ki copy kai nodes par hai: ek version aur ek daam. Sabse bada version sabse naya hai. Har read ke liye program saare nodes se poochta hai, aur unke replies ek ek karke, kisi bhi kram me aate hain. Kai reads ek saath khule ho sakte hain.

Program ek `Reader(r, answer, mend)` banata hai aur ye call karta hai:

- `start(rid)`: `rid` naam ka naya read shuru hota hai.
- `reply(rid, node, version, price)`: us read par kisi node ka reply. Ek node ek read par zyada se zyada ek baar reply karta hai.
- `close(rid)`: us read ka samay khatam. Uska jawab pehle ja chuka ho, to kuch call mat karo. Uske liye ab kuch nahi aata, aur ye naam phir kabhi nahi aata.

Tumhe ye functions diye gaye hain, inhe call karo:

- `answer(rid, version, price)`: jis read ko `r` replies mil jaayein, uske liye ise sirf ek baar call karo, reply number `r` ke dauraan, in `r` me se sabse nayi copy ke saath. Read `r` se kam replies par close ho jaaye, to iski jagah `answer(rid, None, None)` call karo, aur kuch theek mat karo.
- `mend(rid, node, version, price)` node ko wo sabse nayi copy deta hai jo is read ne ab tak dekhi hai.

**Kab theek karna hai:** reply number `r` se pehle, kabhi nahi. Reply number `r` ke dauraan, `answer` ke turant baad, aur uske baad ke har reply ke dauraan: har us node ko theek karo jo is read par reply kar chuka hai aur jiski copy ab tak dekhi sabse nayi copy se purani hai, node number ke badhte kram me. Theek kiye gaye node ke paas wahi copy hai jo tumne di, isliye use wahi version phir mat bhejo. Baad ke kisi reply me usse bhi naya version aaye, to us node ko ek baar aur theek karna hoga.

**Java, C++ aur JavaScript me.**

- Java: dono functions ko aise call karo: `answer.accept(rid, version, price)` aur `mend.accept(rid, node, version, price)`. Fail hue read ke liye: `answer.accept(rid, null, null)`.
- C++: dono ko aise call karo: `answer(rid, version, price)` aur `mend(rid, node, version, price)`. Fail hue read ke liye: `answer(rid, nullopt, nullopt)`.
- JavaScript: fail hue read ke liye `answer(rid, null, null)` call karo.
