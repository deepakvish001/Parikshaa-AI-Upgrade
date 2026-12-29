Booked seats ki linked list se nodes hataane wale **do functions likho**. Ek hi seat number ek se zyada baar ho sakta hai. Dono baad mein list ka pehla node return karte hain.

`struct Ticket { int seat; struct Ticket *next; };`

- `cancel_number(head, seat)` `seat` wale **har** node ko hata deta hai.
- `cancel_place(head, k)` sirf jagah `k` wala node hatata hai, 1 se ginkar. Aisi jagah na ho to kuch nahi badalta.

Har hataya hua node `drop_ticket(node)` ko dena hai, jo likha hua hai: wo node free karta hai aur ginta hai. Program list `make_ticket` se banata hai, aur har request ke baad print karta hai ki kitne tickets bache aur front par kaunsi seat hai.
