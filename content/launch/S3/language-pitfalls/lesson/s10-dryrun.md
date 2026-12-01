Here a vector changes, and the thing to watch is the iterator `it`. The program removes every score below 40 from `35 72 18 90 40` and prints 1 line per step.

On an erase, the elements after the gap move 1 place left, and `erase` returns an iterator to the element that moved in. So that step must not do `++it`: the next element is already under `it`. On a keep, the loop moves on with `++it`. Java does the same with `it.remove()` on an `Iterator`.

The highlighted cell is where `it` points. At the end `it` reaches `end()` and points at no cell.
