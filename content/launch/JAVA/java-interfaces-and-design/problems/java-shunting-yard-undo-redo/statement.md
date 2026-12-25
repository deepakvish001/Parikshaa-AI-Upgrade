A train in the yard is a row of coach numbers, from the front to the rear. It is empty at first. The yard master gives three kinds of orders: `couple x` adds coach `x` at the rear, `uncouple` removes the rear coach, and `rotate` moves the front coach to the rear. An order on an empty train (`uncouple` or `rotate`) is refused.

The master may also take back the last order that is still in force (undo), or do again the order taken back last (redo). A new order that succeeds throws away everything that could be redone. A refused order changes nothing at all.

**Write the class `Controller`** with `boolean run(Command c)`, `boolean undo()` and `boolean redo()`. Each returns `false` when it has nothing to do. `Command` is an interface with `boolean apply(Deque<Integer> train)` (returns `false` if refused) and `void revert(Deque<Integer> train)`. **Write also the three commands** `Couple(int x)`, `Uncouple()` and `Rotate()`.
