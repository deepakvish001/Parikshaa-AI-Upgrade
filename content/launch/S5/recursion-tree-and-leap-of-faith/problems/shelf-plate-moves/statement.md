In the mess of Shivaji Hostel, steel plates are kept on three shelves: `A`, `B` and `C`. Tonight Raju has to shift a stack of `n` plates from one shelf to another. The plates have sizes `1` to `n`. Plate `1` is the smallest and is on top; plate `n` is the biggest and is at the bottom.

One **move** takes the top plate of one shelf and puts it on top of another shelf. Raju has two rules:

- he moves one plate at a time, always a top plate;
- he never puts a bigger plate on a smaller plate.

The stack starts on shelf `src` and must end on shelf `dst`, in the same order. The third shelf is the **helper** shelf `via`.

There is exactly one way with the fewest moves. **For each test, print the number of moves of that way, then the moves themselves in order.** Write each move as `plate x: P -> Q`: plate `x` goes from shelf `P` to shelf `Q`.

Write it as a recursive function `movePlates(n, src, dst, via, moves)` (in Python and C: `move_plates`). It adds the moves to `moves` and returns how many moves it made. Trust the smaller call: if `movePlates(n - 1, ...)` can shift the `n - 1` small plates, what is left for plate `n`?
