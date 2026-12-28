A radio quiz has `n` yes/no questions. The host keeps a secret **rule** that says the right answer, 0 or 1, for every question. A guest does not know the rule, but she has a table with all `r` rules it can be, and she knows the price of each question. Then they play in rounds:

1. The host names a question `x`, any one, also one that was asked before.
2. The guest answers 0 or 1.
3. The host tells the right answer. If hers was wrong, the guest pays `price[x]` rupees.

The host wants her to pay as much as possible. He sees her answers, chooses each question late, and does not have to fix his rule at the start: he only has to make sure that **at least one row of the table agrees with every right answer he has told**. He may go on for as long as he likes.

**Write `unavoidable_price(table, price)`.** `table` is an int64 array of shape `(r, n)` of 0 and 1, one rule a row; rows may repeat. `price` is an int64 array of length `n`. Return the smallest whole number `B` such that some way of answering never makes the guest pay more than `B` rupees in total, whatever the host does. Do not change the inputs.
