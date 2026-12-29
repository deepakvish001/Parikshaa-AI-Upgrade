**Find the smallest difference over all moments, and how many moments have it.** You get `n` medicine codes in the order they were given out.

- A moment is a gap in the list with at least `w` entries before it and at least `w` entries after it.
- At a moment, take the `w` entries just before it and the `w` entries just after it.
- The **difference** of the moment is the smallest number of entries in the later block that you would have to rewrite so that both blocks hold every code **the same number of times**.
- The order inside a block does not matter.

Write the function `calmest(n, w, a)` that returns these two numbers.
