A post office sells `m` ready-made greetings, sent as telegrams. Greeting `i` is a string of lowercase letters and costs `fee[i]` rupees. All greetings are different.

A greeting `A` is **wrapped** in a greeting `B` if `A` appears somewhere inside `B` with **at least one letter of `B` before it and at least one letter after it**. A *bundle* is a list of greetings in which each one is wrapped in the next. One greeting alone is also a bundle.

**Find the largest total fee a bundle can have.**

Write the function `bestBundle(words, fee)` (in Python and C: `best_bundle`) that returns this total.
