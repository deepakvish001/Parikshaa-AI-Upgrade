The chain has cold storages in the hills and in the plains. Each has its own computer, and nobody has set their clocks for years. On the mandi portal a trader reads "updated −7 minutes ago". Worse: from the store in Shimla, whose clock is slow, some lots never arrive, because the sync remembers the time of **our** clock and then asks Shimla for changes after it.

**Write `take_from_store(store, marks, our_now)`.** One call visits one store. All times are texts like `"2026-12-29 14:05:30"`.

- `store.name` is its name.
- `store.changed_from(mark)` returns the store's answer. `mark` is a time of the store's clock; `None` asks for everything. The answer has `rows`, all changes at `mark` or later, each with `lot`, `bags` and `changed_at`, and it has `served_at`. Both times are read from **the store's own clock**: `served_at` is what it showed when it answered.
- `our_now` is what our clock showed at that same moment. Our clock is right.
- `marks` is a dict from store name to the mark for the next visit. A store that was never visited is not in it. Change it in place.

Ask the store once, with its own mark. Then its mark becomes `served_at`, also when no row came. Return the rows for the portal, in the order of the answer, each a dict with

- `lot` and `bags`, unchanged;
- `changed_at`, the moment of the change **on our clock**. The store's clock is as wrong at the change as it is at the answer;
- `age_min`, the full minutes from the change to the answer, rounded down.

A clock can be slow or fast, by seconds or by days, and it can be different on the next visit. A row that stood exactly at the mark can come a second time; send it again, the portal does not mind.

The starter has two helpers: `to_seconds(text)` and `to_text(seconds)`.
