People wait at the reservation window of a railway station, each holding a token number. The queue is a linked list of `struct Person` nodes, front first:

`struct Person { int token; struct Person *next; };`

**Write three functions.** Each makes one new node with `malloc` and returns the front of the queue afterwards.

- `push_front(head, token)` puts the person at the front.
- `push_back(head, token)` puts the person at the back.
- `insert_at(head, k, token)` makes the person stand at place `k`, counted from 1 at the front. The one who was at place `k`, and everyone behind, move back. If `k` is larger than the queue's length plus one, the person goes to the back.

The program around them is written for you. After every arrival it walks the list and prints the token at the front and the token at the back; at the end it prints the whole queue.
