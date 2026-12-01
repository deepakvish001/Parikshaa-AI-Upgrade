Gupta ji's mithai shop has a glass counter with room for `c` trays. Every tray has a number `key` and a price tag `value`. Some trays are **regular** (class `1`: barfi, peda) and some are **festival** trays (class `2`: kaju katli, special laddoo boxes). Trays that are not on the counter wait in the back room.

Two things happen all day:

- `get key`: a customer asks for tray `key`. If it is on the counter, say its value; if not, say `-1`. Asking for a tray counts as **using** it.
- `put key value cls`: tray `key` comes to the counter with value `value` and class `cls`. If it is already on the counter, its value and class are replaced, and this counts as using it. If it is new and the counter is **full**, one tray goes to the back room first: the **least recently used regular tray**; only if there is no regular tray on the counter, the least recently used festival tray.

**Print the answer to every `get`.**

Write two functions, `getTray(key)` and `putTray(key, value, cls)` (in Python and C: `get_tray`, `put_tray`). Each must run in O(1). Use a map from key to node and **two doubly linked lists**, one per class, with the most recently used tray at the front.

> **Note:** A regular tray is removed first even if a festival tray was used much longer ago. Updating a tray can move it to the other class.
