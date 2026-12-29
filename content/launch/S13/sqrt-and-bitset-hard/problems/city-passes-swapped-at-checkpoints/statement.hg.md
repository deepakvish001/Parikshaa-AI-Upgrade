**Type 2 ke har event ke liye batao ki checkpoint `r` ke baad gaadi ka pass kya hai aur wo kitni baar roki gayi.** `n` checkpoints line me hain, pass numbers `1` se `k`.

Checkpoint `i` ke `a`, `b`, `c` hain. `a` se `b` (dono shaamil) pass wali gaadi **roki** jaati hai aur use pass `c` milta hai; pehle se `c` ho tab bhi rukna ginta hai. Baaki seedhi nikalti hain.

`q` events:

- `1 i a b c`: checkpoint `i` ke naye numbers;
- `2 l r x`: pass `x` wali gaadi `l, l+1, ..., r` se kram me guzarti hai.

Guzarne se checkpoints nahi badalte.

`passTrips(n, k, gates, events)` likho (Python aur C me: `pass_trips`) jo har drive ke dono numbers kram se lautaye.
