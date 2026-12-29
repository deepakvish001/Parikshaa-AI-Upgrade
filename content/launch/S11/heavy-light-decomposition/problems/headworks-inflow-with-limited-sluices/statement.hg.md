Paani **headworks ki taraf** behta hai. `n` junctions ek tree banate hain, junction `1` headworks hai, aur har doosra junction `v` apna paani `parent[v]` ko bhejta hai.

Junction `v` par jharna har ghante `spring[v]` litre deta hai, aur sluice har ghante zyada se zyada `cap[v]` litre nikalne deta hai. To uska **outflow** in dono me se chhota hai: `cap[v]`, aur `spring[v]` plus `v` ko paani bhejne wale saare junctions ke outflow.

Queries:

- `1 v x`: `v` ka jharna ab `x` litre deta hai.
- `2 v x`: `v` ka sluice ab zyada se zyada `x` litre nikalne deta hai.
- `3 v`: **junction `v` ka abhi ka outflow print karo.**

Function `sluiceOutflow(n, parent, spring, cap, queries)` likho (Python aur C me: `sluice_outflow`) jo type 3 queries ke jawab kram se lautaye.
