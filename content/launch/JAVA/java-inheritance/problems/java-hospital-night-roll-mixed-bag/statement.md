The hospital's night roll is a list of places. A place can hold a staff member, a token number, a written name, something else, or nothing (`null`). Each gets points:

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

The classes `Nurse` (field `int nights`), `SeniorNurse extends Nurse` (field `int juniors`), `Doctor` (fields `boolean onCall`, `int surgeries`) and `Porter` are written for you.

**Write the class `Ledger`:** `Ledger(Object[] places)`, `static long points(Object o)`, `long of(int i)` (points of place `i`, numbered from 1), `void replace(int i, Object o)` and `long total()` (the sum over all places).
