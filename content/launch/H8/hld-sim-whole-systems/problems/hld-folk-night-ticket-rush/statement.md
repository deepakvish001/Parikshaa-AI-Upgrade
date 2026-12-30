**Design the ticket sale of a folk-music night: how many doors of the waiting room, how long a seat is held, and how many payment slots.** Write `plan(need)`. It returns `{"doors": d, "hold": h, "slots": k}`, or `None` when no design holds every need.

At minute 0, `crowd` people are in the waiting room and all `seats` seats are free. The sale runs for minutes `0` to `by - 1`. Each minute `m` has four steps, in this order:

1. **Holds end.** Everybody who was let in at minute `m - h` and has not paid loses the seat and leaves for good, also from the payment line. These seats are free again. Those of them who are not quitters count as `late`.
2. **Doors.** `d * per_door` people are let in, but never more than there are in the waiting room or free seats at this moment. Each of them holds 1 seat. The people let in are numbered 1, 2, 3, … over the whole sale; whoever has a number that is a multiple of `quit_every` is a **quitter**: he never pays, and his seat stays held until step 1 frees it.
3. **Form.** The others who were let in at minute `m - form_min` and still hold their seat have filled in the form. They join the end of the payment line.
4. **Payment.** The first `k * per_slot` people of the line pay (all, if there are fewer); their seats are sold. The bank is down for the minutes `a` to `a + b - 1`, where `down` is `[a, b]`: then nobody pays, and the line waits.

So with `h` not above `form_min` nobody ever pays. A design holds when all three are true:

- `sold`: at the end at least `goal` seats are sold;
- `late`: over the whole sale at most `late_max` people are `late`; who still holds a seat at the end is not;
- `cost`: `d * door_price + k * slot_price` is at most `budget`.

Ranges: `doors` 1 to 40, `hold` 1 to 20, `slots` 1 to 40, whole numbers. **Any design that holds is right.** You may call `simulate(need, design)` and `report(need, design)`, which stand below your function.

**In Java, C++ and JavaScript.**

- Java and C++: `need` is an object with the same names, such as `need.form_min`. `down` is an array of two numbers in Java and a `pair` in C++. Return a `Design`, or `null` (Java) or `nullopt` (C++) when no design holds.
- JavaScript: `need` is an object. Return `{ doors, hold, slots }` or `null`.
- In Java, `simulate` and `report` belong to `Simulator`.
