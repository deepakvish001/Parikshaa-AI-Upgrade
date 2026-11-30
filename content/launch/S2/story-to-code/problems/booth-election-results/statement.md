The ward of Shivaji Nagar in Pune has just voted for its councillor. There are `m` candidates, with ids 1 to `m`, and `b` polling booths. When counting ends, each booth sends one line to the counting hall: the number of votes each candidate got at that booth.

The returning officer, Mrs Deshpande, needs two results:

- the **overall winner**: the candidate with the **most total votes** over all booths;
- for **each candidate**, the **number of booths they won**. A candidate wins a booth by getting the most votes at that booth.

Ties are settled by the id: **on a tie, the candidate with the smaller id wins**. This rule holds for the overall winner and for every booth. So a booth where every candidate got 0 votes is won by candidate 1.

Note that the winner is decided by votes, not by booths. A candidate can win the most booths and still lose overall.

Write it with two functions:

- `leaderOf(a)` returns the index of the biggest value in the array `a`, the smaller index on a tie;
- `addBooth(totals, won, row)` adds one booth: it adds every count of `row` to `totals`, and adds 1 to `won` for the leader of that booth. It changes the arrays it is given.

The program around them reads the booths one by one, calls `addBooth`, and then prints `leaderOf(totals) + 1` and the array `won`. Indexes start at 0, ids start at 1. A total can be far bigger than one booth's count, so the totals need 64-bit integers.
