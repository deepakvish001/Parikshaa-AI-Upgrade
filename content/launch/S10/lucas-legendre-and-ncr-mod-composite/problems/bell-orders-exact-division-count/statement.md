A temple has many bells. On day `d` of the year count, the priest rings `d` different bells, each once. There are `d!` possible orders, where `d! = 1·2·…·d`.

The festival runs from day `a` to day `b`. The register notes one order for every festival day, so the number of different registers is `N = a! · (a+1)! · … · b!`.

**For a prime `p`, find the largest `k` such that `p^k` divides `N`.**

Write the function `splitCount(a, b, p)` (in Python and C: `split_count`) that returns `k`.
