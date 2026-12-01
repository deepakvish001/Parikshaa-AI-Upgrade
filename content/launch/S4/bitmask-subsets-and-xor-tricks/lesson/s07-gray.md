The loop `m = 0, 1, 2, ...` visits every mask, but 1 step can change many bits. From 7 = `0111` to 8 = `1000`, all 4 bits change. A **Gray code** is an order of all 2^n masks where each step changes exactly 1 bit. The standard one is:

`g(i) = i ^ (i >> 1)`

For n = 3 it gives `000`, `001`, `011`, `010`, `110`, `111`, `101`, `100`. Each step flips 1 bit, and the last mask is also 1 bit away from the first.

**Why only 1 bit?** Going from i − 1 to i flips the lowest set bit of i and every bit below it, say bits 0 to t. Shifting right by 1 and XORing cancels all of them except bit t. So step i flips exactly bit t, the index of the lowest set bit of i. That is `__builtin_ctz(i)` in C++ and `Integer.numberOfTrailingZeros(i)` in Java. Bit 0 flips every 2nd step, bit 1 every 4th step, and so on.

**Going back.** To get i from g, XOR g with all its right shifts: `i = g ^ (g >> 1) ^ (g >> 2) ^ ...`. Bit k of i is the XOR of the bits of g from the top down to k, a prefix XOR read from the top.

**Where it helps.** Walk the subsets in Gray order and 1 item enters or leaves at each step. So you can keep a running sum, or a running count of covered lamps, and update it in O(1) per step, without a table of 2^n values. It also shows up in puzzles about switches and dials where only 1 thing may change at a time, and in counters where a misread during a change must never be off by more than 1 step.

The Gray program prints the 8 codes for n = 3 with the bit each step flips: 0, 1, 0, 2, 0, 1, 0. Then it checks for every n from 1 to 16 that each mask appears once, that each step flips 1 bit, and that the way back gives i again.
