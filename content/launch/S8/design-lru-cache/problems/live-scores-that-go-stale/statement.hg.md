Ek kabaddi league app phone par live scores rakhta hai, zyada se zyada `capacity` matches ke. Score sirf `life` seconds tak sahi rehta hai: time `t` par save hua score **time `t + life` se purana (stale) ho jaata hai**.

Har method ko abhi ka time `t` milta hai, aur time kabhi peeche nahi jaata. **Apna kaam karne se pehle har method saare stale scores hata deta hai.**

- `save(t, match, score)`: is match ka score rakho. Match pehle se rakha ho to uska score badlo aur uski life `t` se dobara shuru karo. Rakha na ho aur app me pehle se `capacity` scores hon, to pehle wo hatao jo **sabse lambe time se use nahi hua**.
- `read(t, match)`: match ka score lautao, ya wo rakha na ho to `-1`.
- `alive(t)`: kitne scores rakhe hain, wo lautao.

Score **use** hota hai jab wo save hota hai aur jab `read` use dhoondh leta hai. Padhne se uski life lambi nahi hoti.

**Class `LiveScores` likho**, constructor `LiveScores(capacity, life)` aur ye teen methods ke saath, har ek saare operations par average O(1) time me. Python me naam yahi hain (C: `scores_new`, `scores_save`, `scores_read`, `scores_alive`).
