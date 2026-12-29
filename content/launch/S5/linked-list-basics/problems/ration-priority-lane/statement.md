People stand in one line, and the person at the front is served. Process these events:

- `join v`: a person with card `v` stands **at the end**;
- `vip v`: a person with card `v` goes straight **to the front**;
- `serve`: the person at the front is served and leaves. If the line is empty, nothing happens.

**For every `serve`, print the card number served, or `empty` if nobody was there. At the end of each day, print the line from front to end, or `empty`.** Every day starts with an empty line.

Keep the line as a singly linked list with `head` and `tail`. Write three functions, `join(v)`, `vip(v)` and `serve()`, each O(1). How `head` and `tail` reach them depends on the language; the starter code shows it.

You may build real nodes, or keep them in arrays (an array pool): node `i` has the card number `val[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** The line can become empty in the middle of the day and fill again. When the last person is served, **both** `head` and `tail` must become null. Someone who comes to an empty line, by `join` or `vip`, is the head **and** the tail.
