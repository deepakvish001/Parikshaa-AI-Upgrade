A chilli store in Guntur joins the chain. The mandi portal has nothing of its stock, so first **everything** must be copied, and after that only the changes. The store's line is slow: the first copy takes many nights. During the day the store sells, and lots that you have copied already change or are emptied.

**Write `nightly(source, portal, state, pages, limit)`.** It is called once each night and returns the new state. `state` is `None` on the first night; after that it is what you returned the night before. What is in it is your choice, as long as JSON can save it.

- `source.lots(after, limit)` returns at most `limit` lots that are in the store now and whose number comes after `after`, in the order of the number. Begin with `after = ""`. A row is `{"lot": …, "bags": …}`.
- `source.changes(since)` returns every lot whose last change was in the second `since` or later: `{"lot": …, "bags": …}`, or `{"lot": …, "gone": true}` when the lot was emptied and is no longer in the store.
- `source.clock()` is the store's clock in whole seconds. It takes no time. The other two calls take time; they show the store as it is when the call begins.
- `portal.put(row)` stores a lot. `portal.remove(lot)` takes it away, and does nothing when the portal does not have it.

**The first copy.** Call `lots` at most `pages` times a night, and go on the next night after the last lot you have. A page with fewer than `limit` rows (perhaps none) is the last one. Do not call `changes` before you have seen the last page.

**The changes.** In the same night, right after the last page, call `changes` once. In every later night call it once, and never call `lots` again. Nothing may be missed, so:

- the first `changes` call must tell you all that has changed since the first copy **began**: `since` is the clock just before the very first `lots` call;
- every later one must tell you all that has changed since the `changes` call before it began: `since` is the clock just before that call.
