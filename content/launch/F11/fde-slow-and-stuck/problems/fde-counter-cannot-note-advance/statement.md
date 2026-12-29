Every order of a wedding card printer is one row in the order system. When a family changes the words on its card, our program has a new proof picture drawn, which takes up to a minute, and puts it into the row.

**What the customer saw.** "I take an advance of Rs 5,000 from the bride's father, I press Save, and the screen says `row is in use`. He stands there with his hand out for a receipt, for a whole minute." It happens at the counter all day, always with orders whose proof is being drawn.

**`make_proof(store, draw, no, tries)` should** put a fresh proof into the row of order `no`, and **nobody at the counter may have to wait for it**.

- `store.lock(no)` and `store.unlock(no)` take and give back the row. `store.read(no)` returns a copy of the row, a dict with `design`, `words`, `advance` and `proof`, or `None` if the order was cancelled. `store.write(no, row)` replaces the whole row. You may read and write only while you hold the lock. These four take no time.
- `draw(design, words)` returns the new proof. It takes time, and meanwhile the people at the counter work on: they may change any field of the row, or cancel the order. If you hold the lock then, they wait. Nobody may wait.
- A proof is right only if `design` and `words` in the row **are still what it was drawn from**. Then put it into the row, and keep everything else as it is in the row **now**.
- If `design` or `words` have changed meanwhile, draw again from what the row says now, at most `tries` drawings in all. A change of `advance` is no reason to draw again.
- Return `"done"`; or `"changing"` if the last allowed drawing was out of date too (leave the row as it is); or `"gone"` if the order is cancelled.

The program runs. **Repair `make_proof`.** The program around it plays the store, the slow drawing and the counter, and adds up the seconds for which somebody waited.
