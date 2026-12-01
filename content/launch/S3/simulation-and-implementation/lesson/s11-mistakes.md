**"Implementation is easy, so it needs no care."** This is the most expensive belief at the 800 to 1200 level. The idea of problem A is easy, but the code is not shorter for that, and every line can be wrong. A Wrong Answer there costs penalty time and calm for the rest of the round. Care means:

- **Write the checklist first.** 2 minutes of writing saves 20 minutes of debugging.
- **Run the corners by hand:** empty, size 1, ties, wrap-around, the largest values.
- **Do not change the plan while typing.** Add a new rule to the list first, then code it.
- **Read the output format again** before you submit: spaces, YES or Yes, 1 answer per line.

Other mistakes:

**"I can update the grid in place."** Reading neighbours from the grid you are writing mixes old and new values. Use a second grid.

**"The answer is the state at step `k % len`."** Only if the cycle starts at step 0. With a tail, use `start + (k - start) % len`.
