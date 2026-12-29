Meenal plans an exhibition of old maps. She asked for "the first 120 maps of the archive's list". In the morning the export gave her 120, in the evening only 40, with no error at all. The archive explained: when it is busy, it sends fewer maps than you ask for.

**Write `first_maps(client, need)`.** It returns a list with the titles of the first `need` maps, in the archive's order. If the archive has fewer maps, return them all.

`client.maps(skip, take)` makes one call. It leaves out the first `skip` maps of the list and returns a dict:

- `"maps"`: the titles that follow, **at most** `take` of them, often fewer;
- `"more"`: `true` if the archive has more maps after the ones it has just sent. When `more` is `true`, at least one map came.

Every call is a disturbance for the archive, so in each call ask for **all** the maps that you still need, never for more than that. Do not call again when you have enough or when nothing more is there. Two maps can have the same title; both count.

The program around your function plays the archive and prints what you returned and every `[skip, take]` you asked for.
