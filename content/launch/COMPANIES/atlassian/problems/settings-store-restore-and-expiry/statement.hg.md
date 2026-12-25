Ek app settings rakhta hai: har key ek number hai jiski ek value hai. Wo `q` commands chalata hai, number `1` se `q` tak. **State** stored settings ka set hai; command 1 se pehle wo khali hai. State `i` matlab command `i` ke theek baad wali state, aur state `0` khali state hai.

- `SET k v t`: command `i` key `k` ke liye value `v` rakhta hai, purani value hata kar. Wo command `i` se `i + t - 1` tak **alive** hai, aur command `i + t` se expired.
- `RESTORE x`: state theek state `x` ban jati hai, jahan `x < i`.
- `GET k`: agar key `k` stored hai aur abhi alive hai to uski value print karo, warna `NONE`.
- `COUNT`: print karo ki abhi kitni keys stored aur alive hain.

Restore purani values **purani expiry ke saath** lata hai: time command number hai aur kabhi peeche nahi jata.

**Har `GET` aur `COUNT` ka jawab kram se print karo.** Function `runStore(commands)` likho (Python aur C me: `run_store`).
