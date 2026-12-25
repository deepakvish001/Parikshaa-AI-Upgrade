Ek delta me paani **headworks ki taraf** behta hai. `n` junctions tree ki tarah jude hain, junction `1` headworks hai, aur har doosra junction `v` apna paani junction `parent[v]` ko bhejta hai.

Junction `v` par ek jharna hai jo har ghante `spring[v]` litre deta hai, aur ek sluice jo har ghante zyada se zyada `cap[v]` litre nikalne deta hai. To uska **outflow** in dono me se chhota hai: `cap[v]`, aur `spring[v]` plus `v` ko paani bhejne wale saare junctions ke outflow. Baaki paani kheton me gir jaata hai.

Queries ko kram se process karo:

- `1 v x`: `v` ka jharna ab `x` litre deta hai.
- `2 v x`: `v` ka sluice ab zyada se zyada `x` litre nikalne deta hai.
- `3 v`: **junction `v` ka abhi ka outflow print karo.**

Function `sluiceOutflow(n, parent, spring, cap, queries)` likho (Python aur C me: `sluice_outflow`) jo type 3 queries ke jawab kram se lautaye.
