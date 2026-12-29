Count each door opening once, even if its message comes again, and forget IDs that are too old.

A frozen food seller pays drivers for every opening. A driver with 40 stops was paid for 61 openings, because the truck's box repeats a message when it gets no answer. Our counter is a small device and cannot remember every ID.

**Write the class `Openings`.** `Openings(keep)` starts empty. `take(at, made, id)` is called for each message: `at` is the time now, `made` the time when the door opened (both in minutes, `made ≤ at`), `id` the message's own text. A repeat has the same `id` and `made`.

**`take` returns a word.** Look at the rules in this order:

1. `"old"` if the message was made **more than** `keep` minutes ago (`made < at - keep`). Do not count or remember it.
2. `"repeat"` if it was counted before.
3. `"counted"` in every other case.

Keep the IDs in **`self.seen`**, a dict from `id` to `made`. When `take` returns, it holds every counted ID that would not be `"old"` if it came again at this same `at`, and **no other**.

Calls come in the order of `at`, but not of `made`. The program around your class prints your words and the size of `self.seen` after each call.
