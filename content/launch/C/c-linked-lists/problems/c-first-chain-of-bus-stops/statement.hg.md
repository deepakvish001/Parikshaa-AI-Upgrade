Ek depot do bus routes likh raha hai. Stop codes ek ek karke aate hain, aur har code route `1` ya route `2` ka hota hai. Route kitna lamba hoga, pehle se pata nahi, isliye har route `struct Stop` blocks ki chain mein rakha jaata hai:

`struct Stop { int code; struct Stop *next; };`

**Do functions likho.**

- `struct Stop *add_stop(struct Stop *head, int code)` `malloc` se ek naya node banata hai, use `head` se shuru hone wali chain ke **end** mein jodta hai, aur chain ka pehla node return karta hai. Khali chain mein `head == NULL` hota hai.
- `int count_stops(const struct Stop *head)` batata hai ki chain mein kitne nodes hain.

Inke aas paas ka program likha hua hai. Wo har code ke liye `add_stop` call karta hai, phir dono chains ko `next` se chalkar print karta hai.
