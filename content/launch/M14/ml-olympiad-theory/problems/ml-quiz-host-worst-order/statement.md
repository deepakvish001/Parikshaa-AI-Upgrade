In a yes/no guessing game against a tricky host, find the smallest total price a smart guesser can always guarantee.

**Write `unavoidable_price(table, price)`.** `table` int64 `(r, n)` of 0 and 1: `r` possible rules (rows may repeat), each saying the right answer, 0 or 1, for all `n` questions. `price` int64 length `n`.

Rounds:

1. The host names a question `x`, any one, repeats allowed.
2. The guest answers 0 or 1.
3. The host tells the right answer. If she was wrong she pays `price[x]` rupees.

The host wants her to pay as much as possible. He sees her answers, picks questions late, and need not fix a rule in advance: he only must keep **at least one row of the table agreeing with every answer told**. He may continue for ever.

**Return the smallest whole number `B`** such that some way of answering never makes her pay more than `B` in total, whatever the host does. Do not change the inputs.
