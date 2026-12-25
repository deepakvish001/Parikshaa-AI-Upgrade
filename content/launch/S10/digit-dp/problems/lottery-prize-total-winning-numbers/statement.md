A lottery sells every ticket number from `lo` to `hi`. A ticket **wins** if the sum of its digits is divisible by `m`. Each winning ticket pays a prize of as many rupees as its own number. For example, ticket `2035` pays 2035 rupees.

**Find the total money the lottery must pay.** The total can be huge, so give it modulo `1000000007`.

Write the function `prizeTotal(lo, hi, m)` (in Python and C: `prize_total`) that returns this value.
