**Write two functions** that delete nodes from a linked list of booked seats. The same seat number may be there more than once. Both return the first node of the list afterwards.

`struct Ticket { int seat; struct Ticket *next; };`

- `cancel_number(head, seat)` removes **every** node holding `seat`.
- `cancel_place(head, k)` removes only the node at place `k`, counted from 1. If there is no such place, nothing changes.

Every removed node must be given to `drop_ticket(node)`, which is written for you: it frees the node and counts it. The program also builds the list with `make_ticket`, and after each request it prints how many tickets are left and the seat at the front.
