A producer writes down every shot of a film. There are exactly four types of shot, and nobody may add a fifth.

| record | cost in rupees |
|---|---|
| `Talk(int pages)` | `375 × pages` |
| `Fight(int people, int minutes)` | `150 × people × minutes + 2000` |
| `Song(int minutes, boolean rain)` | `900 × minutes`, plus `5000` with rain |
| `Retake(Shot of)` | half the cost of `of`, rounded **up** |

**Write the sealed interface `Shot` with `long cost()`, these four records, and the class `Diary`.** `Diary` has `void add(Shot s)`, `int size()`, `Shot get(int number)` (shots are numbered from 1 in the order added) and `long total(String kind)`: the sum of the costs of the shots of that kind. A kind is `talk`, `fight`, `song`, `retake` or `all`. A retake counts only as `retake`.

The program around your types is written for you. It never makes a retake of a retake or of a missing shot. It prints `Shot is not sealed` and stops if `Shot` is not a sealed interface.
