Class `Ledger` likho, jo places ki list ko points de; har place mein kuch bhi ya `null`.

| place mein kya | points |
|---|---|
| `SeniorNurse` | `3 * nights + 10 * juniors` |
| baaki koi `Nurse` | `3 * nights` |
| `onCall` true wala `Doctor` | `50 + 20 * surgeries` |
| `onCall` false wala `Doctor` | `5 * surgeries` |
| `0` se upar `Integer` | wahi number |
| `0` ya neeche `Integer` | `0` |
| `String` | `2 *` length |
| `null` | `0` |
| baaki koi object | `1` |

Likhe hue: `Nurse` (`int nights`), `SeniorNurse extends Nurse` (`int juniors`), `Doctor` (`boolean onCall`, `int surgeries`) aur `Porter`.

`Ledger(Object[] places)`, `static long points(Object o)`, `long of(int i)` (place `i` ke points, 1 se), `void replace(int i, Object o)` aur `long total()` (saari places ka sum).
