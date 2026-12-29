A wholesale grocer's agent was placing the Monday orders at fourteen mills. At the second mill the owner saw a wrong quantity and pressed the red stop button. The agent finished all fourteen: it had looked at the button once, at the beginning. An earlier version had stopped at once, but left a cart open at a mill, and 300 bags stayed locked for nobody.

**Write `run_orders(yard, mills)`.** `mills` is a list of dicts with `name` and `lines`. For each mill, in order: open a cart, add the lines one by one, confirm. `yard` has a clock and these methods:

- `yard.stopped()` says whether the button has been pressed. It takes no time.
- `yard.open(name)` returns `{"ok": True}`, or `{"ok": False, "wait": s}` when the mill is busy.
- `yard.add(name, line)` puts one line into the open cart.
- `yard.confirm(name)` sends the order. It returns `"confirmed"`, or `"timeout"`: then the mill may have the order or not.
- `yard.look(name)` returns `"confirmed"` or `"open"`, the truth at the mill. It only reads and takes no time.
- `yard.release(name)` gives an open cart back. It takes no time and is allowed after the stop.
- `yard.sleep(s)` waits `s` seconds, from 1 to 5; more is refused.

The rules:

1. After the button is pressed, **no `open`, `add` or `confirm` may begin**. One that is already running comes to its end, and its answer counts.
2. When a mill is busy, wait the `s` seconds and open again, at most 3 times `open` for one mill. Sleep in pieces of at most 5 seconds, and never begin a piece after the stop. A third busy answer ends this mill.
3. After a `"timeout"`, look. If the order is there, it is confirmed. If the cart is still open, confirm again, at most 3 times `confirm` for one mill.
4. A cart that is open and will not be confirmed, because of the stop or after the third `confirm`, is released.

Return a dict from the name of **each** mill to what is true at the end: `"confirmed"`, `"released"`, `"busy"` (after the third busy answer), or `"not started"` when the stop came before a cart was open.
