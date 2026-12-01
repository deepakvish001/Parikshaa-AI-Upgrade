The 5 worked examples sit in the sections they teach. Here they are side by side, so you can pick 1 to run again.

| example | section | question | what it shows |
|---|---|---|---|
| 1: stationery shop | what greedy is | the most items for a budget | cheapest first, `break` when the next item does not fit, a check against all 4096 subsets |
| 2: ration counter | exchange argument | the least total waiting | 1 adjacent swap lowers the total by exactly 7 − 2 = 5; shortest first beats all 720 orders |
| 3: 4 rules | counter-examples | which rule for the most talks? | hand-made counter-examples, then a random stress test against brute force on 3000 cases |
| 4: teams and beds | sort + greedy shapes | pair players; match students to beds | neighbours beat ends, 229 against 183; sorted matching gives 11, the best of 720 |
| 5: coin systems | when greedy fails | the fewest coins | greedy against a DP table on 4 coin systems read from the input |

**How to use them.** Before you press Run, guess the output. For worked example 1 with a budget of 500, add the sorted prices yourself until the sum passes 500: you should stop at 8 items. For worked example 2, guess the worst order before the program prints 133. Hint: it is the reverse of the best one.

**Change the input of worked example 5.** It reads the number of coin systems, then for each one k, the k coins and the largest amount to test. Try `1 2 4 8`: powers of 2 never lose. Try `1 10 25`, coins of an old foreign system: greedy pays 30 as 25 + 1 + 1 + 1 + 1 + 1, 6 coins, while 10 + 10 + 10 is 3. Try a system without the coin 1, such as `3 5`, and watch the table: some amounts cannot be paid at all, so they keep `INT_MAX`, and greedy fails in a new way.

**Change worked example 3.** Its random cases come from a small generator with a fixed seed, so the C++ and Java runs print the same lines. Change the seed, or make the talks longer, and see how often each rule fails. The 2 rows of 0 for fewest clashes and earliest finish will often stay at 0, and only 1 of them deserves it.
