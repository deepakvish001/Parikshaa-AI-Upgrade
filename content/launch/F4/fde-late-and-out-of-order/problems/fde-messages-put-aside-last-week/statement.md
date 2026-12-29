A dairy sends paneer in refrigerated trucks. For a week our program could not read the messages of the new boxes and put them aside as **dead letters**. Now it can. Yesterday someone at the dairy pressed "replay all": several trucks went back to the temperature of last Tuesday, and the paneer froze.

Each letter is a dict with `id`, `truck`, `n` (the truck's own number, higher means later), `kind`, `value` and `tries`. There are two kinds:

- `"target"`: the new target temperature of the truck. Only the latest one matters.
- `"opened"`: the door was opened `value` times. Every one matters, however old it is, because the driver is paid for them.

**Write `replay(letters, desk)`.** `desk` has two methods:

- `desk.newest(truck)`: the `n` of the newest `"target"` that the truck's record holds now, `0` if it holds none;
- `desk.apply(letter)`: writes the letter into the record. It returns `True` when that worked and `False` when it failed again.

Go through the letters of **one truck from the smallest `n` up**; the list is in no special order. The trucks may take turns as you like.

- A `"target"` whose `n` is not above `desk.newest(truck)` is out of date: drop it, without `apply`.
- Apply every other letter. If that fails, the letter stays a dead letter with `tries` one higher, and **all later letters of the same truck stay as they are**, untouched, for the next run.

Return the letters that remain dead letters, in any order.
