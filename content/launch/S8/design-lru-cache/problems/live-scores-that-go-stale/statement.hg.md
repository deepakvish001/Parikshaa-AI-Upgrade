Fixed size ka aisa cache design karo jiski entries tay lifetime ke baad expire bhi hoti hain.

App zyada se zyada `capacity` matches ke score rakhta hai. Score sirf `life` seconds tak sahi hai: time `t` par save hua score **time `t + life` se stale ho jaata hai**.

Har method ko abhi ka time `t` milta hai, aur time kabhi peeche nahi jaata. **Apna kaam karne se pehle har method saare stale scores hata deta hai.**

- `save(t, match, score)`: is match ka score rakho. Match pehle se rakha ho to score badlo aur uski life `t` se dobara shuru karo. Rakha na ho aur `capacity` scores pehle se hon, to pehle wo hatao jo **sabse lambe time se use nahi hua**.
- `read(t, match)`: match ka score lautao, ya wo rakha na ho to `-1`.
- `alive(t)`: kitne scores rakhe hain, wo lautao.

Score **use** hota hai jab wo save hota hai aur jab `read` use dhoondh leta hai. Padhne se uski life lambi nahi hoti.

**Class `LiveScores` likho**, constructor `LiveScores(capacity, life)` aur ye teen methods ke saath, har ek saare operations par average O(1) time me. Python me naam yahi hain (C: `scores_new`, `scores_save`, `scores_read`, `scores_alive`).
