A student asks: "I missed a paper because I was ill, and my hostel leave is over. What now?" The answer needs the exam rules, the hostel rules and last week's notices. Sarvodaya University pays for a prompt of a fixed number of words. In the first version the exam rules filled it alone, and the hostel rule never reached the model.

Now each part has a share. **Write `share_words(budget, fixed, parts)`.**

- `budget` is the most words the call may use.
- `fixed` is how many of them are always needed: the instructions, the question and the room for the answer.
- `parts` is a list of dicts: `name`, `percent`, and `passages`, best first. Each passage has a `rule` and its `words`. A passage in the prompt costs **one word more** than its `words`, for its number.

If `fixed` is more than `budget`, return `None`: this question cannot be asked. Otherwise `rest = budget - fixed` is shared in two rounds:

1. **Own room.** Each part has room for `rest * percent // 100` words. It takes its passages in order and stops at the first one that does not fit into what is left of its own room.
2. **The common pot.** All words of `rest` that no passage has used are now one pot. The parts come in the same order once more. Each goes on from the passage where it stopped, takes passages while they fit into the pot, and stops at the first one that does not fit. Then the next part has its turn.

A passage is taken whole or not at all, and a part never jumps over a passage. Return `{"take": take, "free": free}`: `take` maps each part's name to the list of its taken rules, in order, and `free` is what remains of the pot.
