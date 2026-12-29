Write `Controller` and the commands `Couple(int x)`, `Uncouple()` and `Rotate()` for a train, a row of coach numbers from front to rear, empty at first.

`couple x` adds coach `x` at the rear, `uncouple` removes the rear coach, `rotate` moves the front coach to the rear. `uncouple` or `rotate` on an empty train is refused.

Undo takes back the last order still in force; redo does again the order taken back last. A new successful order throws away everything redoable. A refused order changes nothing at all.

`Controller` has `boolean run(Command c)`, `boolean undo()` and `boolean redo()`; each returns `false` when there is nothing to do. `Command` is an interface with `boolean apply(Deque<Integer> train)` (`false` if refused) and `void revert(Deque<Integer> train)`.
