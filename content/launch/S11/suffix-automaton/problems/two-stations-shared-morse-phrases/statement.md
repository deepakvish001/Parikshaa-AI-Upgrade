Two stations, `1` and `2`, send text one letter at a time. You get `q` events in order; an event `x c` means station `x` sends the letter `c`, which is added to the end of its text.

**After every event, print how many different phrases have been sent by both stations so far.**

- A **phrase** is a non-empty run of consecutive letters inside the text of one station. It never joins the two texts.
- A phrase is counted once, however many times each station has sent it.

Write the function `sharedCounts(events)` (in Python and C: `shared_counts`) that gives these `q` numbers.
