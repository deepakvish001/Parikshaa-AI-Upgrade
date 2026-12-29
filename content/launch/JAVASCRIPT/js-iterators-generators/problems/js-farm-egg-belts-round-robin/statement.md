**Write the generator function `roundRobin(belts)`**, which takes one egg weight from each belt in turn. Each belt is an iterable; some never end, and some can jam.

- When it starts, it opens every belt (`belt[Symbol.iterator]()`), in the given order.
- It then goes round the belts in order, again and again, and yields one egg from each. A belt that says done is dropped. It ends when no belt is left.
- A belt's `next()` is called only when an egg is needed from it now, never ahead of time.
- **However it stops** (the reader stops early, or a belt's `next()` throws), every belt that is still open is closed by calling its `return()`, in the order of the belts. A belt that said done or threw is not closed. An error goes on to the reader.
