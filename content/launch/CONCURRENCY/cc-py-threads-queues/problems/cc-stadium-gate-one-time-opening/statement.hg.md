Ek cricket ground mein kuch gates hain. Har fan ek thread hai. Jo fan band gate par pahunchta hai, wahin khada wait karta hai.

**Class `Gate` likho.** `Gate(make_event)` shuru mein band hota hai. `make_event()` ek object deta hai jo `threading.Event` jaisa chalta hai; saara waiting usi se karo.

- `pass_gate()` fan ke apne thread mein call hota hai. Jab fan andar ja sakta ho tab ye return karta hai.
- `open_gate()` gate kholta hai: saare waiting fans andar jaate hain, aur baad wale seedhe andar.
- `close_gate()` gate band karta hai: iske baad aane wale wait karte hain.
- `let_waiting_in()` band gate ke liye hai: jo fans **abhi** wait kar rahe hain wahi andar jaate hain, aur gate band rehta hai. Khule gate par kuch nahi badalta.

Class ke aas paas ka program gates banata hai, fans ko start karta hai aur print karta hai.
