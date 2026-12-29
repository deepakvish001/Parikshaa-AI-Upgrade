Reverse a linked list in groups of `k` nodes, counting the groups from the end. There are `n` trolleys, each tied to the next one, and the first trolley is the head of the chain.

**Cut the chain into groups of exactly `k` trolleys, counting from the tail, and reverse the order inside every group.** The groups stay where they are. If fewer than `k` trolleys are left over at the front, leave them as they are. Return the head of the new chain.

Write the function `reverseFromTail(head, k)` (in Python and C: `reverse_from_tail`). Each node has a number `val` and a link `next`. Change the links; do not just copy values into a new array.
