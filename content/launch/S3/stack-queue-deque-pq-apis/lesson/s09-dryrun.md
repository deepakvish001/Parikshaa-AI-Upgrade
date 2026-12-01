We follow a hand-written min-heap, the same structure that sits inside `priority_queue` and `PriorityQueue`, through 9 operations. The array is shown after each one. For index i the children are 2i + 1 and 2i + 2, and the parent is (i − 1) / 2.

- **push** puts x at the end, then **sifts it up**: while x is smaller than its parent, swap them.
- **pop** takes a[0], moves the last element to index 0, then **sifts it down**: swap with the smaller child while that child is smaller.

Watch 3 things. Every operation does at most about log₂ n swaps. The smallest value is always at index 0. And the array itself is not sorted: after 5 pushes it reads [1 3 8 5 6].
