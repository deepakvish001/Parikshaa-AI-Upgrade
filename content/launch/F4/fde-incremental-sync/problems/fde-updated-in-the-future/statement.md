**Write `take_from_store(store, marks, our_now)`**: fetch the new changes of one store whose clock is wrong, and return them with the times of our clock.

Each cold storage of a chain has its own computer, and nobody sets their clocks. The portal shows lots updated in the future. Worse, a store with a slow clock loses lots, because the sync asks it for changes after a time of **our** clock.

All times are texts like `"2026-12-29 14:05:30"`.

- `store.name` is its name.
- `store.changed_from(mark)` returns the store's answer. `mark` is a time of the store's clock; `None` asks for everything. The answer has
  - `rows`: all changes at `mark` or later, each with `lot`, `bags` and `changed_at`;
  - `served_at`: what the store's clock showed when it answered. `changed_at` is also from **the store's own clock**.
- `our_now` is what our clock showed at that same moment. Our clock is right.
- `marks` is a dict from store name to the mark for the next visit. A store never visited is not in it. Change it in place.

Ask the store once, with its own mark. Then its mark becomes `served_at`, also when no row came.

**Return the rows**, in the order of the answer, each a dict with

- `lot` and `bags`, unchanged;
- `changed_at`, the moment of the change **on our clock**. The store's clock was as wrong at the change as at the answer;
- `age_min`, the full minutes from the change to the answer, rounded down.

A clock can be slow or fast, by seconds or by days, and different on the next visit. A row exactly at the mark can come a second time; send it again.

The starter has two helpers: `to_seconds(text)` and `to_text(seconds)`.
