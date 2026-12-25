Two radio stations, `1` and `2`, send text live, one letter at a time. You get `q` events in the order they happen. An event `x c` means that station `x` sends the letter `c`, which is added to the end of the text of station `x`.

A **phrase** is a non-empty run of consecutive letters inside the text of one station.

**After every event, print how many different phrases have been sent by both stations so far.** A phrase is counted once, however many times each station has sent it. A phrase never joins the texts of two stations.

Write the function `sharedCounts(events)` (in Python and C: `shared_counts`) that gives these `q` numbers.
