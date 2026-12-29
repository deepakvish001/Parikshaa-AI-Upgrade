**Row ke har part ke common patterns gino, aur un sab gintiyon ka sum lautao.** `n` shards ek row me hain, aur shard `i` ka pattern `a_i` hai.

**Part** saath-saath wale kuch shards hain, kam se kam ek. Pattern part me **common** hai agar part ke har `k` shards me kam se kam ek par ho: part me `L` shards hon aur `c` par wo pattern, to `c · k ≥ L`. Ek part me kai common patterns ho sakte hain.

`commonKinds(n, k, a)` likho (Python aur C me: `common_kinds`) jo ye sum lautaye.
