Before coding, write every rule of the statement as a short numbered line. Then code the list from top to bottom.

A made-up statement: *"A parking lot has n places in a row. Each arriving car takes the free place with the smallest number; if none is free, the car is turned away. A departure event frees place p. Print the number of turned-away cars, then the places still taken."*

The checklist:

1. Read n and the events.
2. Keep `taken[1..n]`, all false, and `turnedAway = 0`.
3. Arrival: find the smallest free p and mark it. If there is none, add 1 to `turnedAway`.
4. Departure p: mark `taken[p]` false.
5. Print `turnedAway`.
6. Print every taken p in increasing order. What if none is taken?

Line 6 ends with a question: the list shows you the gaps. The output section may say "print -1" or want an empty line. You find this before coding, not after a Wrong Answer.

> **Note:** Put the checklist into the code as comments, 1 comment per line.

Also list what the statement does **not** say. Can a departure name an empty place? If the statement promises it cannot, write "guaranteed" and add no code. If it promises nothing, handle it.
