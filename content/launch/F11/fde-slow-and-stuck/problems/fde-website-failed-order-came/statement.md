Repair `serve`, which takes card orders from a website, so that no order is saved after the website has given up on it.

**What the customer saw.** "On Sunday 40 people ordered and 64 orders came. The website had told them `failed`, so they pressed again. Later nobody got through at all. And the store room had paper laid aside for orders that do not exist." Our program gives each of the two systems behind it 30 seconds. The website waits 10.

**`serve(desk, usual, most, save, back)` should** take one request after the other until none is left. All times are whole seconds.

1. `desk.next()` gives the oldest request, a dict with `id` and `until`, the second at which the website gives up. It waits for one if need be, and returns `None` when no more will come. Requests already given up are still in the line. `desk.now()` is the time now.
2. If fewer than `usual` seconds are left until `until`, do not start: refuse at once.
3. Otherwise ask for the paper with `desk.hold_paper(id, limit)`, and after a yes for the machine with `desk.hold_press(id, limit)`. Each waits at most `limit` seconds and returns `"yes"`, `"no"` or `"timeout"`.
4. After both have said yes, call `desk.save(id)`. That takes exactly `save` seconds, and the answer needs `back` seconds more to reach the website. It must be there **at `until` or before**.
5. So each `limit` is the largest that still leaves room for step 4, but never more than `most`. If it would be under `1`, do not ask.
6. In every other case end the request with `desk.refuse(id)`, and nothing may stay laid aside for it. `desk.undo_paper(id)` and `desk.undo_press(id)` take a hold back in no time. After a `"timeout"` you **do not know** whether the hold was made: undo it too. An undo without a hold does no harm.

The program around it plays the website, both systems and the clock.
