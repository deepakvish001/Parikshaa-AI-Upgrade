An online shop keeps items aside for an order, then takes the money. Any step can fail, and then nothing may stay kept aside.

**Write `async function placeOrder(items, shop)`.** `items` is an array of item names (a name may repeat). The shop gives:

- `shop.hold(item)` keeps one piece aside. It rejects with `out of <item>` when none is left.
- `shop.pay(count)` charges for `count` pieces. It can reject with `card declined`.
- `shop.release(item)` puts one held piece back.

Hold the pieces one by one in the given order, then pay once. If a step fails, stop, release the pieces you hold, **latest first, one at a time**, and resolve to `failed: <message>`. Otherwise resolve to `ok`. `placeOrder` must never reject, and it must resolve only after all releases are done.

The program around your function is written for you and logs every step when it finishes.
