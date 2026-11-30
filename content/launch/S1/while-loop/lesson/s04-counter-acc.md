Two kinds of variables appear in almost every loop:

- A **counter** counts how many times something happened. It starts at 0 and goes up by 1: `bought++`.
- An **accumulator** collects a total. It starts at the "empty" value, 0 for a sum (1 for a product), and adds each new piece: `sum += i`.

**Example 2** adds 1 + 2 + … + n. For n = 100 the sum is 5050. Use `long long` / `long`: for n = 10^6 the sum is about 5·10^11.

**Example 3** is a loop that stops on a condition, not after a fixed count: a student with `money` rupees buys samosas at `price` each until the next one is too expensive. For `100 30`: buy, 70 left; buy, 40 left; buy, 10 left; 10 < 30, stop. It prints `3 10`. You do not know the number of rounds in advance, which is exactly when `while` fits best. (Here `money / price` gives the same answer faster; the loop is for learning the shape.)
