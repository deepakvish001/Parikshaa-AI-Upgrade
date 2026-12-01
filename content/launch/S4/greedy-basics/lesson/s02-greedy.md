A greedy algorithm builds the answer in steps. At each step it looks at the choices that are still allowed, takes the one that is **best right now** by some simple rule, and commits to it. It never undoes a choice.

Take a small case. Meena has 300 rupees at a stationery shop in Indore, and 12 items cost `120 35 60 250 15 90 45 180 75 20 140 55`. **What is the largest number of items she can buy?** Each item counts the same, so the rule is plain: buy the cheapest item that is left, while the money lasts. Sorted, the prices are `15 20 35 45 55 60 75 ...`. The first 6 cost 15 + 20 + 35 + 45 + 55 + 60 = 230. The 7th costs 75, and 230 + 75 = 305 is more than 300, so she stops at 6. Every later item costs at least 75 too, so the loop can `break` there.

Why is that the best? Say some other set of k items fits the budget. Replace its most costly item by the cheapest item it does not hold, if that one is cheaper. The cost does not go up and the count stays k. Repeat, and the set turns into the k cheapest items, which therefore also fit. So no set beats the greedy count. This "swap towards the greedy choice" step is the exchange argument; the next sections use it again and again.

2 properties make a greedy correct. You can say them in an interview:

- **Greedy choice property.** Some best answer contains the greedy's first choice. (Here: some best set contains the cheapest item.)
- **Optimal substructure.** After that choice, what is left is a smaller problem of the same kind, and a best answer to it, plus the first choice, is a best answer to the whole. (Here: the same shop, with the item gone and less money.)

Together they let the greedy repeat 1 safe step until the problem is empty.

The program below runs the greedy for 5 budgets and checks each answer against all 4096 subsets of the 12 items. A check like this is cheap to write and catches a wrong greedy at once. Note the budget of 10: even the cheapest item costs 15, so the answer is 0, and the loop handles it with no special case.
