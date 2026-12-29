`n` people form a tree: person 1 is the head, and every person from 2 to `n` has one senior. A person who gets a call rings their juniors **in increasing order of number**, and calls the next one only after the previous has finished **all** of their own calls, down the whole chain.

**Print all `n` people in the order they get the call, starting with person 1.**

Write a function `callOrder(n, kids)` (in Python and C: `call_order`), where `kids[v]` is the list of juniors of `v` in increasing order. The chain can be `10^5` long, so recursion can run out of call stack: **use your own stack instead.** A senior can have a larger number than a junior.
