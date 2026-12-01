At the fair price shop in Rampur village, people stand in one line with their ration cards. Gupta ji, the shopkeeper, serves the person at the counter, one at a time. Three things can happen during the day:

- `join v`: a person with card `v` comes and stands **at the end** of the line.
- `vip v`: an elderly person or a person with a disability, card `v`, is taken straight **to the front** of the line, ahead of everybody.
- `serve`: Gupta ji serves the person at the front, who leaves the line. If nobody is in the line, nothing happens.

**For every `serve`, print the card number of the person served, or `empty` if the line was empty. At the end of each day, print the line from the counter to the end, or `empty`.** Every day starts with an empty line.

Keep the line as a singly linked list with a `head` (the person at the counter) and a `tail` (the last person). Write three functions: `join(v)`, `vip(v)` and `serve()`, each doing its work in O(1). How `head` and `tail` reach the functions depends on the language; the starter code shows it.

You may build real nodes with pointers or references, or keep the nodes in arrays (an array pool): node `i` has the card number `val[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** The line can become empty in the middle of the day and fill up again. When the last person is served, **both** `head` and `tail` must become null. And when someone comes to an empty line, by `join` or by `vip`, that person is the head **and** the tail.
