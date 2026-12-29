Split a model's list of travellers into the good ones and the bad ones, with a reason for each bad one.

A family of twelve sent their names to a travel desk in one chat message. The model wrote one age as `"five"`, and the desk's program threw away the whole list.

**Write `sort_travellers(items)`.** `items` is the model's list. A good item is a dict with `name`, `age` and, for a baby, `with`: the name of the adult who holds it.

The **tidy form** of a name has no spaces at its ends and one space between words. Two names are the same when their tidy forms are, in small or capital letters.

For a bad item `why` is **the first** of these that fits:

1. `not a traveller`: the item is not a dict.
2. `name`: `name` is not there, is not a string, or has nothing but spaces.
3. `age`: `age` is not there, or is not a whole number from `0` to `120`. `True` and `5.0` are not whole numbers.
4. `repeat`: an earlier item that passed rules 1 to 3 has the same name **and** the same age.
5. `no adult`: the age is below `2`, and `with` is not the name of an adult in this list. An adult is an item of age `18` or more that passed rules 1 to 4. It may stand **anywhere** in the list, also after the baby.

**Return a dict with two lists**, both in the order of `items`:

- `good`: for each good item `{"name": ..., "age": ...}`, the name in tidy form;
- `bad`: for each other item `{"place": ..., "why": ...}`. `place` is its position in `items`; the first is `1`.
