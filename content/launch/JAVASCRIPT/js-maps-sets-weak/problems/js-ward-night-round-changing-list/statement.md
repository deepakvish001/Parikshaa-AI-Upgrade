A night nurse keeps the ward list as a `Set` of patient numbers, in the order they were written. She visits patients from the front of this list, one by one, while the list itself keeps changing.

Each patient may have **orders**. They are carried out, in the given order, the **first** time that patient is visited:

- `A x`: write `x` at the end of the list. If `x` is already on it, nothing changes.
- `D x`: strike `x` off the list. If `x` is not on it, nothing changes.
- `B x`: if `x` is on the list, strike it off and write it again at the end. Otherwise nothing changes.

The round follows the list as it is now: a patient struck off before their turn is not visited, a patient written at the end is visited later in the same round, and a patient who was already visited and is written again is visited again (but their orders are not repeated).

**Write the function `nightRound(ward, orders)`.** `ward` is a `Set` of numbers that you must change, and `orders` is a `Map` from a patient number to an array of pairs `[op, x]`. Return an array of the patient numbers in the order they were visited. The program around it prints that array and then what is left in `ward`.
