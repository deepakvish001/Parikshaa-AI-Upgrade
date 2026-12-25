Selectors watch `n` trial scores arrive one by one. A score may be negative because of penalties. Their rating of the trials is the **total of the `k` highest scores seen so far**. While fewer than `k` scores have arrived, all of them count.

**Write the class `BestTotal`.** `new BestTotal(k)` starts with no scores. `long add(int score)` takes the next score and returns the current rating.

Equal scores are separate scores: each one can count.
