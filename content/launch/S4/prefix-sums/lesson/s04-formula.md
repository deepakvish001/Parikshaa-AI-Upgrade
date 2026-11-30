The sum of `a[l..r]`, both ends included, is:

**sum(l, r) = pre[r] - pre[l-1]**

Here is why. `pre[r]` is the total of days 1 to `r`. `pre[l-1]` is the total of days 1 to `l-1`. Take the 2nd total away from the 1st, and only days `l` to `r` are left.

Check it on the tea stall. Days 3 to 5 sold 15 + 7 + 20 = 42 cups. The formula gives `pre[5] - pre[2]`, that is 63 - 21 = 42. It matches. For days 1 to 8 it gives `pre[8] - pre[0]`, that is 96. Here `pre[0]` pays off: there is no special case for `l = 1`.

**The off-by-one.** The usual bug is `pre[r] - pre[l]`. It looks neat, but it takes away day `l` too. For days 3 to 5 it gives 63 - 36 = 27, which loses the 15 cups of day 3. For a range of 1 day, like day 6, it always gives 0. A test with `l = r` catches this bug at once.

**0-based arrays.** In C++ and Java, input often goes into `b[0..n-1]`. Keep `pre` the same shape: `pre[0] = 0` and `pre[i+1] = pre[i] + b[i]`. Now `pre[i]` is the sum of the first `i` values, that is `b[0..i-1]`. The sum of `b[L..R]` is `pre[R+1] - pre[L]`. It is the same formula with every index moved by 1.

Pick 1 style per program, and write it in a comment at the top. Mixing the 2 styles is the most common off-by-one of all.

2 quick tests catch almost every slip. A range of length 1 must give that 1 value. The whole array must give `pre[n]`.

**Worked example 1** builds `pre` for the tea stall. It answers 3 ranges with the right and the wrong formula, side by side. Then it answers days 3 to 5 again in the 0-based style.
