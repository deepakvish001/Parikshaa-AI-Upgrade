Write the class `BestTotal`: after each of `n` scores arrives, give the **total of the `k` highest scores seen so far**. While fewer than `k` have arrived, all count.

`new BestTotal(k)` starts with no scores. `long add(int score)` takes the next score and returns the current total. A score may be negative. Equal scores are separate: each one can count.
