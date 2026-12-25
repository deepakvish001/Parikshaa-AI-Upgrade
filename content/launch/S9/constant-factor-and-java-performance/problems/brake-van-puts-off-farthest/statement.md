A train calls at stations `1, 2, ..., n` in order. Its brake van may carry at most `cap` kg.

At station `i`, first all parcels whose destination is `i` are unloaded. Then parcel `i`, of weight `weight[i]` and destination `dest[i]`, is loaded. While the van now holds more than `cap` kg, the guard puts off one parcel: the one with the **farthest destination**. Among those with the same farthest destination he takes the one **loaded last**. The new parcel can be put off too.

A parcel that is never put off reaches its destination, even if that is beyond station `n`.

**Find how many parcels reach their destination, and their total weight.**

Write the function `brakeVanLoad(n, cap, weight, dest)` (in Python and C: `brake_van_load`) that returns these two numbers.
