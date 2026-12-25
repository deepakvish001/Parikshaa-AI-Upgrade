The hostel mess keeps token numbers in **queues**: a new token joins at the back, and only the front token can be seen or taken out. The cook, Raju, wants a **stack**: the token put in last must come out first.

The type `MessQueue` is given. It has `push(x)` (join at the back), `pop()` (remove and return the front), `front()` and `size()`.

**Build the class `MyStack` using only `MessQueue` objects and these four operations**, with:
- `push(x)`: put `x` on the stack;
- `pop()`: remove and return the top value, or `-1` if the stack is empty;
- `top()`: return the top value without removing it, or `-1` if empty;
- `empty()`: return whether the stack is empty.

Any of the operations may be the slow one, as long as a single call does about one pass over the queue.
