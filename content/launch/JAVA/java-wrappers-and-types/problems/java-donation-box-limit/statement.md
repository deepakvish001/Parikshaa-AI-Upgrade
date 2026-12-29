**Write the method `static boolean add(int[] box, int c, int v)`**, which adds `c * v` to a balance only if nothing overflows an `int`.

`box[0]` is the balance. Each entry is `c` coupons of value `v`. A negative value is money paid out, so the balance may go below zero.

If both `c * v` and the new balance fit in an `int`, store the new balance and return `true`. Otherwise leave `box[0]` as it is and return `false`. The rule holds for `c * v` on its own, even if the new balance would have fitted.

The program prints `OK` or `NO` and the balance after every entry.
