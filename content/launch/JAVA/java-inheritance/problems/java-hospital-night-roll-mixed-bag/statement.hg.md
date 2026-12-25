Hospital ka night roll places ki ek list hai. Ek place mein staff member, token number, likha hua naam, kuch aur, ya kuch bhi nahi (`null`) ho sakta hai. Har ek ko points milte hain:

| place mein kya hai | points |
|---|---|
| `SeniorNurse` | `3 * nights + 10 * juniors` |
| koi aur `Nurse` | `3 * nights` |
| `Doctor` jiska `onCall` true hai | `50 + 20 * surgeries` |
| `Doctor` jiska `onCall` false hai | `5 * surgeries` |
| `0` se bada `Integer` | wahi number |
| `0` ya usse chhota `Integer` | `0` |
| `String` | `2 *` uski length |
| `null` | `0` |
| koi aur object | `1` |

Classes `Nurse` (field `int nights`), `SeniorNurse extends Nurse` (field `int juniors`), `Doctor` (fields `boolean onCall`, `int surgeries`) aur `Porter` likhi hui hain.

**Class `Ledger` likho:** `Ledger(Object[] places)`, `static long points(Object o)`, `long of(int i)` (place `i` ke points, 1 se ginti), `void replace(int i, Object o)` aur `long total()` (sab places ka sum).
