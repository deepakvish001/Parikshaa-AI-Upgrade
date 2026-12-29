Aisa key-value store chalao jisme values expire hoti hain aur koi bhi purani state wapas laayi ja sakti hai. `q` commands hain, `1` se `q`. **State** stored settings ka set hai; command 1 se pehle khaali. State `i` matlab command `i` ke theek baad wali, aur state `0` khaali.

- `SET k v t`: command `i` key `k` ke liye value `v` rakhta hai, purani hata kar. Wo command `i` se `i + t - 1` tak **alive** hai, aur command `i + t` se expired.
- `RESTORE x`: state theek state `x` ban jaati hai, jahan `x < i`.
- `GET k`: key `k` stored aur abhi alive hai to value print karo, warna `NONE`.
- `COUNT`: abhi kitni keys stored aur alive hain, print karo.

Restore purani values **purani expiry ke saath** laata hai: time command number hai aur kabhi peeche nahi jaata.

**Har `GET` aur `COUNT` ka jawab kram se print karo.** Function `runStore(commands)` likho (Python aur C me: `run_store`).
