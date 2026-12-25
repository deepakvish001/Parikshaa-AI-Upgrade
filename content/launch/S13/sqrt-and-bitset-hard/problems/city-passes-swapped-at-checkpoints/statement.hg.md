Sheher ki ek lambi sadak par line me `n` checkpoints hain, number `1` se `n`. Har gaadi ke paas ek pass hota hai jiska number `1` se `k` tak hai.

Checkpoint `i` ke teen numbers hain: `a`, `b` aur `c`. Agar gaadi ka pass `a` se `b` tak hai (dono shaamil), to guard use **rokta** hai, pass le leta hai aur badle me pass `c` deta hai. Gaadi ke paas pehle se pass `c` ho tab bhi ye rukna gina jaata hai. Baaki pass wali gaadi seedhi nikal jaati hai aur uska pass wahi rehta hai.

Kram se `q` events hote hain:

- `1 i a b c`: checkpoint `i` ke naye numbers `a`, `b`, `c` ho jaate hain;
- `2 l r x`: pass `x` wali gaadi checkpoints `l, l+1, ..., r` se isi kram me guzarti hai.

**Type 2 ke har event ke liye batao ki checkpoint `r` ke baad gaadi ke paas kaunsa pass hai, aur wo kitni baar roki gayi.** Gaadi ke guzarne se checkpoints par kuch nahi badalta.

Function `passTrips(n, k, gates, events)` likho (Python aur C me: `pass_trips`) jo har drive ke dono numbers kram se lautaye.
