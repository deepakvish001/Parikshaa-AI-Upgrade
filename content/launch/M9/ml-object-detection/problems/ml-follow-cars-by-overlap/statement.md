Give every detected car an ID that follows it from photo to photo, for example so that the car in photo 7 is known to be the car of photo 6.

A **track** has a number, its last box, `hits` (boxes given in all) and `missed` (photos in a row without a box). None exist at first. For each photo in order:

1. **Link.** Compute IoU of every living track's last box with every box of this photo. Among pairs whose track and box are both free, link the **largest IoU** that is **at least** `line`; repeat until none is left. Ties: smaller track number, then smaller box index.
2. **Linked track:** that box becomes its last box, `hits` + 1, `missed` = 0.
3. **Track without a box:** `missed` + 1. If now **greater than** `max_age`, the track ends for good.
4. **Box without a track** starts a new track with `hits` 1, `missed` 0. New numbers 1, 2, 3, … over the whole video, in box index order, never reused.
5. **Report** for each box: its track's number if that track's `hits` is now at least `min_hits`, else `0`.

IoU is common area over union area.

**Write `follow_cars(photos, line, max_age, min_hits)`.** `photos` is a list of `(m, 4)` arrays with rows `x1, y1, x2, y2`; `m` varies and may be 0. Return a list with one array of `m` whole numbers per photo. Earlier reports never change. Do not change the inputs.
