Bhopal ki ek lambi road par `n` traffic signals hain. Signal `i` har `c_i` second me dohrata hai. Ye uska **cycle** hai.

Shuru ke cycles `k` lambai ke ek **pattern** me chalte hain: input sirf `c_1` se `c_k` deta hai, aur `i > k` ke liye `c_i = c_{i-k}` hai. Aapke function ke bahar ka code poori list pehle se bana deta hai.

Control room signals ke ek group ko ek hi ghadi se chala sakta hai agar ghadi ka **tick** (seconds ka poora number) group ke har cycle ko divide karta ho. Tick jitna bada ho utna achha.

`q` orders hain:

- `1 l r x`: rush hour. Signal `l` se `r` me `x` se lamba har cycle `x` ho jaata hai. Baaki waise hi rehte hain.
- `2 p c`: signal `p` ki jagah naya signal lagta hai jiska cycle `c` hai.
- `3 l r d`: planner ek sawaal poochta hai. Maano signal `l` se `r` tak har cycle me `d` extra seconds jode jaayein. Tab is group ka sabse bada tick kya hoga?

Sawaal sirf ek soch hai: usse koi cycle nahi badalta.

**Type 3 ke har order ke liye wo sabse bada poora number batao jo `l` se `r` tak har signal `i` ke `c_i + d` ko divide karta hai.**

Function `commonTicks(n, cycle, orders)` likho (Python aur C me: `common_ticks`) jo jawab kram se lautaye.
