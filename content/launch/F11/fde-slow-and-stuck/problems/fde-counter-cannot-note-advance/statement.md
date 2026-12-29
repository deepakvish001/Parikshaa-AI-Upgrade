Repair `make_proof`, which puts a fresh proof picture into the row of a card order, so that **nobody at the counter has to wait for it**.

**What the customer saw.** "I take an advance of Rs 5,000 and press Save, and the screen says `row is in use` for a whole minute." It happens to orders whose proof is being drawn.

**`make_proof(store, draw, no, tries)`** works on order `no` with these:

- `store.lock(no)` and `store.unlock(no)` take and give back the row. `store.read(no)` returns a copy of the row, a dict with `design`, `words`, `advance` and `proof`, or `None` if the order was cancelled. `store.write(no, row)` replaces the whole row. Read and write only while you hold the lock. These four take no time.
- `draw(design, words)` returns the new proof. It takes time, and meanwhile the counter may change any field of the row or cancel the order. If you hold the lock then, they wait.

**Rules**

1. A proof is right only if `design` and `words` in the row **are still what it was drawn from**. Then put it in, and keep everything else as it is in the row **now**.
2. If `design` or `words` have changed meanwhile, draw again from what the row says now, at most `tries` drawings in all. A change of `advance` is no reason to draw again.

**Return** `"done"`; or `"changing"` if the last allowed drawing was out of date too (leave the row as it is); or `"gone"` if the order is cancelled.

The program around it plays the store, the drawing and the counter, and adds up the seconds somebody waited.
