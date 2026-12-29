**Write the steps `HideWord` and `KeepFirst` and rewrite `Pipeline`**, so that a text can pass through any steps, in the order of their numbers.

The starter's `Pipeline` cleans the notices of a hostel: it hides the word `secret`, then keeps the first 8 words. Both are written into `run`, one after the other, so no step can be added or taken away.

The interface `Step` is given: `order()` is the number of the step, which never changes, and `apply(text)` returns the changed text. A text is words with single spaces between them.

- `HideWord(order, word)`: every word that is equal to `word` becomes as many `*` as it has characters. `pin` hides `pin`, not `pins`.
- `KeepFirst(order, limit)`: keeps the first `limit` words. A shorter text stays as it is.
- `Pipeline()` starts **without steps** and has four methods:
  - `addStep(step)` adds a step.
  - `run(text)` sends the text through all steps, from the lowest number to the highest, and returns the result. **Steps with the same number run in the order in which they were added.** Without steps the text comes back unchanged.
  - `runUpTo(order, text)` does the same with only the steps whose number is `order` or less.
  - `removeSteps(order)` takes away all steps with exactly this number and returns how many there were.

Steps may be added in any order of numbers, also between two runs. The program around your classes adds steps of its own: one turns the words around, one writes the number of words at the end.

In Python the methods are `add_step`, `run_up_to` and `remove_steps`.
