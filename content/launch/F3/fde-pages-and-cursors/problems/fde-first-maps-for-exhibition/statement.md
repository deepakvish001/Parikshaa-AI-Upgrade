Get the first `need` maps of an archive's list, although a call may send fewer than you asked for.

An exhibition needs the first 120 maps. In the morning the export gave 120, in the evening only 40, with no error: a busy archive sends fewer.

**Write `first_maps(client, need)`.** `client.maps(skip, take)` makes one call. It leaves out the first `skip` maps of the list and returns a dict:

- `"maps"`: the titles that follow, **at most** `take` of them, often fewer;
- `"more"`: `true` if the archive has more maps after the ones it has just sent. When `more` is `true`, at least one map came.

The program prints every `[skip, take]` you ask for. The rules:

- In each call ask for **all** the maps that you still need, never for more than that.
- Do not call again when you have enough or when nothing more is there.
- Two maps can have the same title; both count.

**Return a list with the titles of the first `need` maps**, in the archive's order. If the archive has fewer, return them all.
