Write the class `Ledger`, which gives points to a list of places holding anything, or `null`.

| what is in the place | points |
|---|---|
| `SeniorNurse` | `3 * nights + 10 * juniors` |
| any other `Nurse` | `3 * nights` |
| `Doctor` with `onCall` true | `50 + 20 * surgeries` |
| `Doctor` with `onCall` false | `5 * surgeries` |
| `Integer` above `0` | the number itself |
| `Integer` `0` or below | `0` |
| `String` | `2 *` its length |
| `null` | `0` |
| any other object | `1` |

Written: `Nurse` (`int nights`), `SeniorNurse extends Nurse` (`int juniors`), `Doctor` (`boolean onCall`, `int surgeries`) and `Porter`.

`Ledger(Object[] places)`, `static long points(Object o)`, `long of(int i)` (points of place `i`, from 1), `void replace(int i, Object o)` and `long total()` (sum over all places).
