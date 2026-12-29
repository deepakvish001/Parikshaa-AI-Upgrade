A card printer sells simple wedding cards on a website that another firm runs. When somebody presses Order, the website calls our program and waits. After a few seconds without an answer it tells the customer "failed, please try again" and stops listening.

**What the customer saw.** "On Sunday evening 40 people ordered and 64 orders came. The website had told them `failed`, so they pressed again. Later nobody got through at all, although nothing of ours was down. And on Monday the store room had paper laid aside for orders that do not exist." Our program gives each of the two systems behind it 30 seconds. The website waits 10.

**`serve(desk, usual, most, save, back)` should** take one request after the other until none is left. All times are whole seconds.

- `desk.next()` gives the oldest request, a dict with `id` and `until`, where `until` is the second at which the website gives up. It waits for one if need be, and returns `None` when no more will come. Requests whose website has already given up are still in the line. `desk.now()` is the time now.
- If fewer than `usual` seconds are left until `until`, do not start: refuse at once, for the next one may still have time.
- Otherwise ask for the paper with `desk.hold_paper(id, limit)`, and after a yes for the machine with `desk.hold_press(id, limit)`. Each waits at most `limit` seconds and returns `"yes"`, `"no"` or `"timeout"`.
- After both have said yes, call `desk.save(id)`. That takes exactly `save` seconds, and the answer needs `back` seconds more to reach the website. It must be there **at `until` or before**. So each `limit` is the largest that still leaves room for this, but never more than `most`. If it would be under `1`, do not ask.
- In every other case the request ends with `desk.refuse(id)`, and nothing may stay laid aside for it. `desk.undo_paper(id)` and `desk.undo_press(id)` take a hold back; they take no time. After a `"timeout"` you **do not know** whether the hold was made: undo it too. An undo without a hold does no harm.

The program runs. **Repair `serve`.** The program around it plays the website, both systems and the clock.
