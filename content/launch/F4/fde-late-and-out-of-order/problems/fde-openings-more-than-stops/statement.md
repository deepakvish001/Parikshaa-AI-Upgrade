A frozen food seller pays its drivers a little for every door opening, one for each stop. A driver with 40 stops was paid for 61 openings. The box in the truck sends every opening, and when the network gives no answer, it sends the same message again. Our counter runs on a small device at the depot that restarts when its memory is full, so it cannot remember every ID for ever.

**Write the class `Openings`.** `Openings(keep)` starts empty. `take(at, made, id)` is called for each message as it comes: `at` is the time now, `made` the time when the door opened (both in minutes, `made ≤ at`), `id` the message's own text. A repeat has the same `id` and the same `made`. Look at the rules in this order and return a word:

1. `"old"` if the message was made **more than** `keep` minutes ago (`made < at - keep`). It is not counted and not remembered; a person looks at it.
2. `"repeat"` if it was counted before.
3. `"counted"` in every other case.

Keep the IDs in **`self.seen`**, a dict from `id` to `made`. When `take` returns, `self.seen` holds every counted ID that would not be `"old"` if it came again at this same `at`, and **no other**.

The calls come in the order of `at`, but not in the order of `made`. The program around your class prints your words and the size of `self.seen` after each call.
