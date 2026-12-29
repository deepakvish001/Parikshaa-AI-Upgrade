Stops ki linked list wale bus routes ke **do functions likho**:

`struct Stop { int code; struct Stop *next; };`

- `struct Stop *add_stop(struct Stop *head, int code)` `malloc` se ek naya node banata hai, use `head` se shuru hone wali chain ke **end** mein jodta hai, aur chain ka pehla node return karta hai. Khali chain mein `head == NULL` hota hai.
- `int count_stops(const struct Stop *head)` batata hai ki chain mein kitne nodes hain.

Har stop code route `1` ya route `2` ka hota hai, aur route kitna bhi lamba ho sakta hai. Inke aas paas ka program likha hua hai. Wo har code ke liye `add_stop` call karta hai, phir dono chains ko `next` se chalkar print karta hai.
