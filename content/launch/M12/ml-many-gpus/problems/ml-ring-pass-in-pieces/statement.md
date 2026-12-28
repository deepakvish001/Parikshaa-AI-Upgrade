`k` sheds stand in a ring. A belt runs from shed `i` to shed `i + 1`, and from the last shed back to shed 0. Each shed holds a line of `n` numbers, its **buffer**. At the end every shed must hold the sum of all the buffers, place by place, but no shed ever sends its whole buffer at once.

The `n` places are cut in order into `k` pieces: piece 0 is the first `sizes[0]` places, piece 1 the next `sizes[1]`, and so on. The cut is the same in every shed. Pieces may differ in size, and a piece may be empty.

The work goes in rounds. In a round **every shed sends one piece of its buffer to the next shed, all at the same moment**. What is sent is the content at the start of the round. The sender keeps its own copy.

- **What to send.** In the first round shed `i` sends piece `i`. In every later round a shed sends the piece that it received in the round before, as it now stands in its buffer.
- **What to do with it.** In the first `k - 1` rounds the numbers that arrive are **added** to the same places of the receiver. In the `k - 1` rounds after that they **replace** what was there.

After `2(k - 1)` rounds all is done. The run was stopped after `s` rounds, and you want to know what the sheds hold at that moment.

**Write `ring_state(buffers, sizes, s)`.** `buffers` is a float array of shape `(k, n)`, one line for each shed. Return the array of the same shape after `s` rounds, and an integer array of length `k`: how many numbers the belt **leaving** shed `i` has carried so far. Do not change `buffers`.
