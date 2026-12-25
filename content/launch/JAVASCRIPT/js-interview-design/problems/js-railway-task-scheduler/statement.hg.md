Ek chhote railway station ka signal cabin apne kaam apni ghadi par plan karta hai. Ghadi `0` se shuru hoti hai aur tabhi chalti hai jab tumhe chalane ko kaha jaaye.

**Class `Scheduler` likho:**
- `now()` ghadi ka time deta hai.
- `schedule(id, delay, priority, fn)` `fn` ko time `now() + delay` ke liye rakhta hai. Agar usi `id` wala task abhi waiting hai, to naya use **replace** karta hai.
- `cancel(id)` us `id` ka waiting task hataata hai aur `true` deta hai; koi waiting nahi to `false`.
- `runUntil(t)` ek ek karke har waiting task chalata hai jo time `t` ya usse pehle due hai, aur phir ghadi ko `t` par rakhta hai.

Agla task wo hai jiska **due time sabse pehle** ho; unme se **zyada priority** wala; unme se jiski `schedule` call **pehle** hui (replacement nayi call maani jaati hai).

Task chalte waqt `now()` uska due time hota hai. Task `schedule` aur `cancel` call kar sakta hai, aur isse aage ka order badalta hai, usi `runUntil` mein bhi. Chal raha task waiting nahi mana jaata. Tasks khud pehle se likhe hue hain.
