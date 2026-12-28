A detector finds the cars in every photo of a road camera, but it does not know that the car in photo 7 is the car of photo 6. Give each car a number that follows it.

A **track** has a number, the box where it was seen last, `hits` (how many boxes it has been given in all) and `missed` (how many photos in a row it has gone without a box). At the start there are no tracks. For each photo, in order:

1. **Link.** Take the IoU of the last box of every living track with every box of this photo. Among the pairs whose track and box are both still free, link the pair with the **largest IoU**, as long as it is **at least** `line`. Repeat until no pair is left. Ties: the smaller track number, then the smaller box index.
2. **Linked track:** the box becomes its last box, `hits` goes up by 1, `missed` becomes 0.
3. **Track without a box:** `missed` goes up by 1. If it is now **greater than** `max_age`, the track ends and never comes back.
4. **Box without a track** starts a new track with `hits` 1 and `missed` 0. New tracks get the next numbers 1, 2, 3, … over the whole video, in the order of the box index. A number is never used twice.
5. **Report** for each box of the photo: the number of its track if that track's `hits` is now at least `min_hits`, and `0` otherwise (not sure yet).

Here IoU is the common area divided by the area that the two boxes cover together.

**Write `follow_cars(photos, line, max_age, min_hits)`.** `photos` is a list of arrays of shape `(m, 4)` with rows `x1, y1, x2, y2`; `m` changes from photo to photo and can be 0. Return a list with one array of `m` whole numbers for each photo. Earlier reports are never changed later. Do not change the inputs.
