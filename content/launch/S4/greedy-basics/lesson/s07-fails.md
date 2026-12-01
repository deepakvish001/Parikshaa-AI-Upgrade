Greedy is not a method that always works with the right rule. Some problems have **no** correct greedy rule at all, and the honest answer is "use another tool".

**Coins.** Give change for an amount with the fewest coins. The greedy rule: use as many of the largest coin as fit, then the next one, and so on. With Indian coins and notes `1 2 5 10 20 50` it is always right; worked example 5 checks every amount from 1 to 300. Now change the coins to `1 3 4` and the amount to 6. Greedy takes 4, then 1 and 1: 3 coins. The best is 3 + 3: 2 coins.

Where does the exchange argument break? To prove greedy, we would swap part of the best answer for the greedy's first coin, the 4. But the best answer is 3 + 3. Taking 4 out of it leaves 2, and 2 needs 2 coins of 1, so the swap makes it worse. The **greedy choice property fails**: no best answer for 6 contains a 4.

Worked example 5 reads 4 coin systems from the input, works out the true fewest coins for every amount with a small table, and lists the amounts where greedy loses:

| coins | amounts tested | greedy loses at | first loss |
|---|---|---|---|
| `1 3 4` | 1 to 20 | 4 amounts | 6: greedy 3 coins, best 2 |
| `1 2 5 10 20 50` | 1 to 300 | none | - |
| `1 7 10` | 1 to 40 | 9 amounts | 14: greedy 5 coins, best 2 (7 + 7) |
| `1 5 6 9` | 1 to 30 | 10 amounts | 11: greedy 3 coins, best 2 (5 + 6) |

The table it builds is **dynamic programming**: the best answer for amount x comes from the best answers for x minus each coin. Stage S7 teaches DP properly. For now, read the table as a check that is always right, the same role brute force plays in the other examples.

**Another classic failure: the knapsack.** A bag holds 10 kg. Items weigh 6, 5 and 5 kg and are worth 30, 20 and 20 rupees. Greedy by value per kg takes the 6 kg item (5 rupees per kg, the best rate); after it only 4 kg are left, and nothing else fits: 30. The best is the 2 items of 5 kg: 40. If you could take part of an item, greedy by rate would be right; with whole items it is not.

**Warning signs** that a greedy may fail:

- A choice changes what is left in a way the rule cannot see (the leftover 2 after taking a coin of 4).
- The best answer has to combine several smaller choices that each look worse alone.
- You found a counter-example. Then stop trying to fix the rule with special cases; that rarely ends well. Think DP, brute force with pruning, or a smarter search.
