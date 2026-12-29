**Write `nightly(source, portal, state, pages, limit)`**: copy a new store's whole stock to the portal over several nights, and after that send only the changes.

The store's line is slow, so the first copy takes many nights. During the day the store sells, and lots you have copied already change or are emptied.

The function is called once each night and returns the new state. `state` is `None` on the first night, then what you returned the night before. What is in it is your choice, as long as JSON can save it.

- `source.lots(after, limit)` returns at most `limit` lots that are in the store now and whose number comes after `after`, in the order of the number. Begin with `after = ""`. A row is `{"lot": …, "bags": …}`.
- `source.changes(since)` returns every lot whose last change was in the second `since` or later: `{"lot": …, "bags": …}`, or `{"lot": …, "gone": true}` when the lot was emptied and is no longer there.
- `source.clock()` is the store's clock in whole seconds. It takes no time. The other two calls do, and show the store as it is when the call begins.
- `portal.put(row)` stores a lot. `portal.remove(lot)` takes it away, or does nothing when the portal does not have it.

**The first copy.** Call `lots` at most `pages` times a night; the next night go on after the last lot you have. A page with fewer than `limit` rows (perhaps none) is the last one. Do not call `changes` before you have seen it.

**The changes.** Right after the last page, in the same night, call `changes` once. In every later night call it once, and never call `lots` again. Nothing may be missed:

- for the first `changes` call, `since` is the clock just before the very first `lots` call, so it tells all that changed since the first copy **began**;
- for every later one, `since` is the clock just before the `changes` call before it.
