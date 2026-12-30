**Write a class `Copy` that holds an office's ration cards as a tree of hashes, and finds the cards on which another office differs by asking for few hashes.**

The cards are numbered 0 to `size - 1`, and `size` is a power of 2. Each card has some kilos, 0 at first.

**The tree.** Part 1 is the root. Part `p` has the left half `2p` and the right half `2p + 1`. The parts `size` to `2 * size - 1` are the leaves; card `c` is the leaf `size + c`. With `size` 1 the root is the only leaf. The hash of a leaf is `leaf(card, kilos)`, of any other part `join(left hash, right hash)`; both functions are given.

The program makes one `Copy(size)` for each office and calls:

- `put(card, kilos)`: set the kilos of a card. Return nothing.
- `hash(part)`: return your hash of this part.
- `differing(ask)`: return the sorted list of cards whose kilos differ in the other office. `ask(part)` returns the other office's hash of that part. The program counts these calls.

**Ask exactly by these rules:**

1. Ask for the root first. Ask for no part twice.
2. If the hash of a part is the same as yours, all its cards agree. Ask nothing below it.
3. If a part differs and is not a leaf, ask for its left half. If that is the same, the right half must differ: treat it as different without asking for its hash. If the left half differs, ask for the right half too.

You may trust that different parts have different hashes. Do not work out a hash of the other office yourself.

**In Java, C++ and JavaScript.**

- Java: `differing` gets the other office as an object; `other.ask(part)` stands for `ask(part)`. In C++ and JavaScript, `ask` is a function.
- Java and C++: every hash is a `long` (`long long`). `differing` returns a `List<Integer>` (Java) or a `vector<int>` (C++).
- JavaScript: the hashes are ordinary numbers; no `BigInt` is needed.
