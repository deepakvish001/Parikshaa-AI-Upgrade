**Write the class `EventBus`**, which hands each event to the handlers of its type and of every type above it.

`Event` (with `type` and `text`) and the interface `Handler` (one method, `handle(event)`) are given.

- `addType(name, parent)` makes a new type under `parent`; the parent `"-"` means that nothing is above it. It returns `false` and changes nothing when `name` is already a type or `parent` is not one yet.
- `subscribe(type, handler)` returns the number of the subscription: `1`, `2`, `3` and so on in each bus. An unknown type gives `0` and uses up no number.
- `unsubscribe(id)` ends a subscription. It returns `false` when `id` was never given or has already ended.
- `publish(event)` calls the handlers and returns how many it called, or `-1` when the event's type is unknown.

Rules for `publish`:

- First come the handlers of the event's own type, then those of its parent, then of the parent's parent, up to the top. Within one type the older subscription comes first.
- One handler object is called **once** for an event, at its first place, even if it subscribed several times or to several of these types.
- A handler may end its own subscription inside `handle`. Who gets an event is settled before the first handler is called.

Two buses know nothing of each other. In Python the first method is `add_type`.
