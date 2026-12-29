Send failed messages through again, in order for each truck, without bringing back an old setting.

A dairy sends paneer in refrigerated trucks. Messages that our program could not read were put aside as **dead letters**. Someone replayed them all: trucks went back to last Tuesday's temperature, and the paneer froze.

A letter is a dict with `id`, `truck`, `n` (the truck's own number, higher means later), `kind`, `value` and `tries`. There are two kinds:

- `"target"`: the truck's new target temperature. Only the latest matters.
- `"opened"`: the door was opened `value` times. Every one matters, however old: the driver is paid for them.

**Write `replay(letters, desk)`.** `desk` has two methods:

- `desk.newest(truck)`: the `n` of the newest `"target"` in the truck's record now, `0` if there is none;
- `desk.apply(letter)`: writes the letter into the record. It returns `True` when that worked, `False` when it failed again.

`letters` is in no special order. Handle the letters of **one truck from the smallest `n` up**; trucks may take turns as you like.

- Drop a `"target"` whose `n` is not above `desk.newest(truck)`, without `apply`.
- Apply every other letter. If that fails, it stays a dead letter with `tries` one higher, and **all later letters of the same truck stay as they are**, untouched.

**Return the letters that remain dead letters**, in any order.
