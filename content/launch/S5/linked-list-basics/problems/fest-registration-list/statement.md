You get roll numbers in the order students registered for an event. Add each one **at the end** of a linked list. **For each event, print the length of the list, then the roll numbers from head to tail.**

Keep a singly linked list with two pointers: `head` (the first node) and `tail` (the last node). Write a function `pushBack(v)` (in Python and C: `push_back`) that adds a node with value `v` at the end and keeps both correct. How `head` and `tail` reach the function depends on the language; the starter code shows it.

You may build real nodes, or keep them in arrays (an array pool): node `i` has the value `val[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** One event can have `10^5` students. If every append walks from the head to the end, the walks add up to about `5 · 10^9` steps, which is far too slow. With a tail pointer each append is a few steps.
