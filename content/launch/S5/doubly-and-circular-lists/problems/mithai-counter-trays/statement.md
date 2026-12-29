Build a cache of `c` trays that removes the least recently used one, regular trays before festival ones.

Each tray has a `key`, a `value` and a class: `1` regular, `2` festival.

- `get key`: print its value if on the counter, else `-1`. This counts as **using** it.
- `put key value cls`: if the tray is on the counter, replace value and class (this is a use). If new and the counter is **full**, first remove the **least recently used regular tray**; only if there is none, the least recently used festival tray.

**Print the answer to every `get`.**

Write `getTray(key)` and `putTray(key, value, cls)` (in Python and C: `get_tray`, `put_tray`), each O(1), with a map from key to node and **two doubly linked lists**, one per class, most recently used in front.

> **Note:** A regular tray goes first even if a festival tray is much older. An update can move a tray to the other class.
