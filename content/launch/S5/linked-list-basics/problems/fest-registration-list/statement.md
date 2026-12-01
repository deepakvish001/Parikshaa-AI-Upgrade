At the annual fest of Kendriya Vidyalaya Jhansi, Arjun runs the registration desk for every event. When a student registers, Arjun writes the roll number **at the end** of that event's list. When the desk closes, he reads the list out from the start and tells the teacher how many students registered.

You get the roll numbers in the order the students registered. **For each event, print the length of the list, and then the roll numbers from the head of the list to the tail.**

Keep each list as a singly linked list with two pointers: `head` (the first node) and `tail` (the last node). Write a function `pushBack(v)` (in Python and C: `push_back`) that adds a node with value `v` at the end and keeps both `head` and `tail` correct. How `head` and `tail` reach the function depends on the language; the starter code shows it.

You may build real nodes with pointers or references, or keep the nodes in arrays (an array pool): node `i` has the value `val[i]` and the next node `nxt[i]`, and node `0` plays the role of `nullptr` / `null`.

> **Note:** One event can have `10^5` students. If every append walks from the head to the end first, the walks add up to about `5 · 10^9` steps, which is far too slow. With a tail pointer each append is a few steps.
