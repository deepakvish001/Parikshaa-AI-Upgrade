**Write the class `Selectors`** over scores that arrive one by one (a score can be negative). With `n` scores so far, the **top group** is the `k` highest of them, where `k` is `n / 3` **rounded up**. It has:

**Write the class `Selectors`**:
- `void add(int score)`: a new score.
- `int cut()`: the lowest score in the top group.
- `long long topSum()`: the sum of the top group.

`cut` and `topSum` are called only after at least one `add`. Equal scores are separate scores. The program keeps **two** `Selectors` objects, one for each academy, so they must not share data.
