Aisi queue design karo jo hamesha sabse zyada requested gaana bajaye, barabari me sabse haal ki request wala.

Har request tab tak wait karti hai jab tak baj na jaaye. Ek gaane ki kai requests wait kar sakti hain.

- `request(song)`: gaane ki ek request jodo. Is gaane ki ab kitni requests wait kar rahi hain, wo lautao.
- `playNext()`: wo gaana bajao jiski **sabse zyada requests** wait kar rahi hain. Agar kai gaanon ki sabse zyada hain, to unme se wo jiski **aakhri waiting request** sabse baad me aayi. Bajane par gaane ki **sirf wahi ek aakhri request** khatam hoti hai. Gaane ka number lautao, ya kuch wait na kar raha ho to `-1`.

**Class `SongQueue` likho**, constructor `SongQueue()` aur ye do methods ke saath, har ek O(1) average time me. Python aur C me method `playNext` ka naam `play_next` hai (C me `queue_new` bhi).
