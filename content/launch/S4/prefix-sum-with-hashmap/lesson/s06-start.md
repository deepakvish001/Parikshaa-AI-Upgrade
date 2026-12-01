Every template in this chapter starts the map with one entry before the loop. It is the most forgotten line, so it gets its own section.

A stretch from day 1 to day r has total `pre[r] - pre[0]`, and `pre[0] = 0` is the total of no days at all: the **empty prefix**. The loop never creates it, because the loop adds a prefix only after a day. So we put it in by hand:

| question | starting entry | it means |
|---|---|---|
| count | `{0: 1}` | the prefix 0 has been seen once |
| longest | `{0: -1}` | the prefix 0 ends at index -1, just before index 0 |

With `{0: -1}`, a stretch that starts at index 0 and ends at r has length `r - (-1) = r + 1`. That is right.

**What goes wrong without it?** A school bus in Bhopal notes, at each stop, how many children got on minus how many got off: `2 2 -1 1 3 2`. **Which stretches of stops add exactly k = 4 children?** The prefixes are `2 4 3 4 7 9`. The stretches are stops 1..2, 1..4 and 4..5.

- With `{0: 1}`, the count is 3. Without it, only 4..5 is found: 1. Every stretch that starts at stop 1 is lost.
- With `{0: -1}`, the longest is stops 1..4, length 4. Without it, the longest found is 4..5, length 2.

The program in this section prints all 4 numbers, so you can see the loss.

The starting entry is not always 0. For "wins beat losses by d", it is still `{0: ...}`, because the empty prefix is 0 and only the lookup changes. For a mod key it is `{0: 1}` too: the empty prefix has remainder 0. For a prefix XOR it is `{0: 1}`, because the XOR of no values is 0.

> **Note:** A test where the answer starts at index 0 catches a missing starting entry. Put one in every set of tests you write: for example `k` equal to the first value.
