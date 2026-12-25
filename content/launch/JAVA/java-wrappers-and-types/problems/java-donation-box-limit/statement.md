The festival committee keeps its balance in one Java `int`. Each entry is `c` coupons of value `v`: the box changes by `c * v`. A negative value is money paid out, so the balance may go below zero.

**Write the method `static boolean add(int[] box, int c, int v)`.** `box[0]` is the balance. If both `c * v` and the new balance fit in an `int`, store the new balance and return `true`. Otherwise leave `box[0]` as it is and return `false`. The rule holds for `c * v` on its own, even if the new balance would have fitted.

The program prints `OK` or `NO` and the balance after every entry.
