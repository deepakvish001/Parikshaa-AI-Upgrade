Saath wale acts ke block ko khiskane wale moves lagao, phir aakhri order print karo.

`n` acts, `1` se `n` numbered, shuru me `1, 2, ..., n` order me hain. Move act `a` se act `b` tak ka **block** (abhi ke order me padosi) uthata hai aur andar ka order wahi rakhkar **act `c` ke theek baad** rakhta hai. `c = 0` ho to **sabse aage**.

`m` moves hain. `a`, `b` se pehle hai (ya `a = b`), aur `c` block me nahi.

**Aakhri running order print karo.**

`moveBlock(a, b, c)` likho (Python aur C me: `move_block`) jo ek move **O(1)** me kare. **Doubly linked list** rakho (arrays `prv[k]` aur `nxt[k]`), dono siron par sentinels.

> **Note:** Move sirf un chaar jagah ke arrows badalta hai jahan block kata aur joda jaata hai; andar ke arrows wahi rehte hain.
