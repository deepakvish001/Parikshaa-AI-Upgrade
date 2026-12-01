Worked examples 1 to 3 are in the sections on complement, frequency and pair counting. Here they stand side by side with **worked example 4**, which reads its words from the input, so you can try your own.

| example | pattern | key | the trap it shows |
|---|---|---|---|
| 1: kurtas and dupattas | complement | `T - x` | adding first counts self-pairs when T = 2x |
| 2: canteen cards | frequency map | the card number | the map has no order; a majority needs 2·c > n |
| 3: cash box changes | count first, then add | the remainder | `-3 % 5` is `-3`; the answer needs 64 bits |
| 4: spelling club | grouping | sorted letters, letter shape | `c.toString()` is not a key |

**Worked example 4.** Mrs. Saxena runs a spelling club in Lucknow. She has 11 word cards: `stop pots loop noon tops pool deed spot polo moon toot`. She sorts them into piles in 2 ways. Only the signature changes; the grouping code is the same.

- **Same letters.** The key is the sorted word. `stop`, `pots`, `tops` and `spot` all become `opst`: 1 pile of 4. `loop`, `pool` and `polo` all become `loop`. The other 4 words are alone. 6 piles.
- **Same shape.** Each new letter gets the next code: a, b, c and so on. `noon`, `deed` and `toot` are all `abba`. `loop`, `pool` and `moon` are all `abbc`. The 4 anagrams of `stop` are `abcd`, and `polo` is `abcb`, alone. 4 piles.

So the same 11 cards give 6 piles or 4 piles, depending only on the key. `moon` joins `loop` and `pool` by shape, though it shares no pile with them by letters.

The piles print in the order their first card appeared. Java gets that order from a `LinkedHashMap`. C++ keeps a separate `vector` of keys, because `unordered_map` has no order.

> **Note:** `groups[k]` in C++ and `computeIfAbsent` in Java both create an empty list for a new key. That is right when you group, and a bug when you only meant to read.
