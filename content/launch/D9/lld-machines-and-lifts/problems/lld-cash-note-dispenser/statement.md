**Write the class `CashMachine`**, which decides which notes to pay out, drives a feeder that can jam, and keeps its books right in every case.

The interface `Feeder` is given; it is the hardware:

- `push(value, count)` puts `count` notes of `value` rupees into the tray. It returns false if it jams.
- `present()` opens the tray for the customer.
- `pullBack()` brings everything in the tray back into the machine.

`CashMachine(feeder, room, perSlip, perDay)` starts without notes.

- `load(value, count)` puts notes of one value in. The machine holds at most `room` notes of each value; what does not fit stays out. Returns how many went in.
- `withdraw(card, amount)` returns the first word that fits:
  1. `over-slip`: `amount` is more than `perSlip`.
  2. `over-day`: with this amount the card would get more than `perDay` today.
  3. `no-notes`: the usable notes cannot make exactly `amount`.
  4. `jam`: a `push` returned false.
  5. `paid`.
- `notesLeft(value)`: the notes of this value in the machine, `0` for a value never loaded.
- `total()`: the rupees in the machine.
- `leftToday(card)`: how much this card may still take today.
- `newDay()`: every card has its full `perDay` again.

**Which notes:** as many of the largest value as possible, so that the rest can still be paid exactly; then the same for the next value, and so on. With one 500 and three 200, an amount of 600 is paid as three 200.

**The feeder:** for the first three words it is not touched at all. Otherwise `push` is called once for each value used, largest first, never with count `0`. If all return true, `present()` is called once. If one returns false, nothing more is pushed and `pullBack()` is called once.

After a `jam` no note has left and nothing counts for the card. The value that jammed is blocked: `withdraw` does not use its notes until the next `load` of that value, even one with count `0`. Blocked notes still count in `notesLeft` and `total`.

In Python: `pull_back`, `notes_left`, `left_today`, `new_day`.
