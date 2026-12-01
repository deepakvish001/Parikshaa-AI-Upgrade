A greedy is guilty until proven innocent. Before you write the proof, spend 2 minutes trying to **break** it: find a small input where its answer is not the best. If you find one, you saved an hour of coding a wrong idea. If you try hard and fail, you also learn why the rule works, and that is the start of the exchange argument.

**How to hunt.** Think about what the rule likes most, and build an input where that favourite choice blocks 2 better ones.

- **Earliest start** likes a talk that starts early. Make it very long: `[0,10] [1,2] [3,4]`. The rule takes `[0,10]` and nothing else fits, so it gets 1. The best is 2: `[1,2]` and `[3,4]`.
- **Shortest** likes a short talk. Put it across the gap between 2 longer ones: `[0,5] [4,7] [6,11]`. The rule takes `[4,7]`, which clashes with both others, so it gets 1. The best is 2: `[0,5]` and `[6,11]`.
- **Fewest clashes** is harder to break, and that is a lesson in itself. You need 11 talks: a row `[1,3] [3,5] [5,7] [7,9]`, 1 talk `[4,6]` in the middle, and 3 copies each of `[2,4]` and `[6,8]`. The middle talk has only 2 clashes, so the rule takes it first, and that kills `[3,5]` and `[5,7]`. It ends with 3, while the row gives 4.

**Then let the computer hunt.** Write a brute force that tries all 2^n subsets for n up to 7, run the greedy and the brute force on thousands of random small inputs, and print the smallest input where they differ. Worked example 3 does this for all 4 rules on 3000 random cases:

| rule | wrong in | smallest case found |
|---|---|---|
| earliest start | 361 of 3000 | `[8,12] [11,14] [8,10]` |
| shortest | 65 of 3000 | `[7,11] [4,8] [10,14]` |
| fewest clashes | 0 of 3000 | none |
| earliest finish | 0 of 3000 | none |

2 things stand out. First, the smallest cases depend on **ties**: in `[7,11] [4,8] [10,14]` all 3 talks are 4 long, and the rule breaks the tie by taking the first, `[7,11]`, which clashes with both others. Always test ties on purpose. Second, the random test never caught fewest clashes, yet the rule is wrong. **A stress test that finds nothing is not a proof.** It only says the counter-examples, if any, are rare or large. Use both tools: hand-made cases aimed at the rule's weak spot, and a random test against a brute force.

**The habit, in 1 line:** for every greedy you think of, write down 1 input that might break it, and check it, before you write the code.
