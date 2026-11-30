The water department of Barmer district in Rajasthan is surveying the old wells of its villages. In each village, the team writes down the **depth** of every well in metres, one after another as they visit them.

The department has solar pumps that can serve **two wells at once**. A pump comes with a pipe of exactly `d` metres, and it works on two wells only if their depths **add up to exactly `d`**: the pipe goes down one well and the rest of it down the other.

For each village, the team wants to know how many **pairs of wells** could share a pump. A pair is two **different** wells, the `i`-th and the `j`-th with `i < j`. Two wells with the same depth are still two different wells, and one well can be part of many pairs.

You get `t` villages. Each village has its own wells and its own `d`, and nothing carries over from one village to the next.

**For each village, print the number of pairs `i < j` with `depth[i] + depth[j] = d`.**

If no pair works, print 0. The count can be very large.

The starter code gives only the skeleton. You write the reading, the solving and the printing.
