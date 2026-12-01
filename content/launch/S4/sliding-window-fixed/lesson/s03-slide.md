Here is the key fact. Two windows next to each other differ in only 2 values:

`sum(s + 1) = sum(s) + a[s + k] - a[s]`

The new day `a[s + k]` comes in. The old day `a[s]` goes out. Everything in the middle stays.

So the plan has 2 parts:

1. **Build** the first window: add `a[0]` to `a[k - 1]`. That is k additions.
2. **Slide**: for `i` from k to n - 1, do `sum += a[i] - a[i - k]`. After this line, the window is `a[i - k + 1 .. i]`.

Each slide is 2 operations, so the total is k + 2(n - k), which is **O(n)**. Extra memory is O(1).

**Worked example 1** runs both ways on Ravi's 10 days with k = 4. Both find 3163 rupees from day 6. The slow way does 28 additions, the slide does 16. The gap looks small here. For n = 2·10^5 and k = 10^5, it is 10^10 against about 3·10^5.

The average needs no new idea. The best average of k days is the best sum divided by k, because k is the same for every window. The program keeps money in integers and prints 790.75 by working in paise.

> **Note:** Start `best` from the first window's sum, not from 0. With losses, every window can be negative, and 0 would be a wrong answer.
