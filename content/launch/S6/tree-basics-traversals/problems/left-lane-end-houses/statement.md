A village grows from the temple house. From a house, at most two lanes go on, a left lane and a right lane, and each leads to one more house. A house from which no lane goes on is a **lane end**.

In summer the water tanker cannot enter left lanes. So cans are carried to every house that is a lane end **and** was reached by a left lane from the house before it. Each house needs some number of cans. **Find the total number of cans to carry.** The temple house was not reached by any lane, so it never counts.

Write the function `leftEndTotal(root)` (in Python and C: `left_end_total`) that returns the total number of cans. `root` is the top node; the tree is already built for you from the input.
