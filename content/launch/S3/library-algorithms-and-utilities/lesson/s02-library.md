A library function beats a hand-written loop for 3 reasons.

- **Less code.** `count(v.begin(), v.end(), 6)` is 1 line; the loop is 3 lines and 1 more variable.
- **Fewer bugs.** The library binary search has run in millions of programs. Yours, written late at night in a contest, may loop forever or return the wrong end of a run of equal values.
- **Clear intent.** `max_element` tells the reader the goal at once.

Most C++ algorithms take a **range** as 2 iterators: `begin` points at the first element, `end` just past the last. The range is half-open, [begin, end), so its length is `end - begin`. Many functions return an **iterator**, not an index: subtract `v.begin()` to get the index, and read `end` as "none".

The library is not magic. Each function has a cost and rules, such as "the range must be sorted". Break a rule and you get a wrong answer with no error.
