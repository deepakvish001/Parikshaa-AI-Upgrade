A canteen window receives orders one after another. Each order is a number of plates, and `0` means the manager rang the bell.

**Write the generator `trays(orders, cap)`.** `orders` is an iterator that can be read **only once**, and it may never end. Yield one pair `(orders_on_tray, plates)` for each tray sent out:

- Orders go on the open tray in the order they arrive. A tray holds at most `cap` plates and an order is never split.
- A tray is sent as soon as it holds exactly `cap` plates, **before another order is read**.
- If the next order does not fit, the open tray is sent and that order starts the next tray.
- A bell sends the open tray. With an empty tray it does nothing.
- If the orders end, a tray that is not empty is sent.

The program around it is written for you. It repeats a register of orders `rounds` times (`rounds = 0`: for ever), takes at most `m` trays, and prints after each tray how many orders have been read so far.
