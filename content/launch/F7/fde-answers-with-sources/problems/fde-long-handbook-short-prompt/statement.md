**Write `share_words(budget, fixed, parts)`: share the words of a prompt between several parts, so that no part fills it alone.**

A university's helper needs exam rules, hostel rules and notices for one question. The exam rules filled the prompt, and the hostel rule never reached the model.

- `budget`: the most words the call may use.
- `fixed`: how many of them are always needed.
- `parts`: a list of dicts with `name`, `percent` and `passages`, best first. A passage has a `rule` and its `words`. In the prompt it costs **one word more** than its `words`, for its number.

If `fixed` is more than `budget`, **return `None`**. Otherwise share `rest = budget - fixed` in two rounds:

1. **Own room.** Each part has room for `rest * percent // 100` words. It takes its passages in order and stops at the first that does not fit into what is left of its room.
2. **The common pot.** All words of `rest` not used so far are one pot. The parts come once more, in the same order. Each goes on from the passage where it stopped and takes passages from the pot until one does not fit. Then the next part has its turn.

A passage is taken whole or not at all, and a part never jumps over one.

**Return `{"take": take, "free": free}`**: `take` maps each part's name to the list of its taken rules, in order, and `free` is what remains of the pot.
