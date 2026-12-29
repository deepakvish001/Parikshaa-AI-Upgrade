A book shop asks the courier for a parcel label. The courier prints it in the background, so the shop's program must ask again and again: "Is it ready?" At first it asked every second, and the courier blocked the shop. Now it must ask less and less often, but the packer should not stand there for nothing either.

**Write `wait_for_label(courier, first, top, patience)`.** `courier` is given to you:

- `courier.ask()` returns `"queued"`, `"making"`, `"ready"` or `"failed"`. Asking takes no time.
- `courier.now()` is the number of seconds since the start.
- `courier.sleep(s)` waits `s` seconds.

Ask at once, at second 0. `"ready"` and `"failed"` are final: return that word. After any other answer wait, then ask again:

- The first wait is `first` seconds. Every next wait is double the wait before, but never more than `top`.
- When an answer is **different from the answer before**, things are moving: the next wait is `first` again, and it doubles from there.
- Never wait past second `patience`. If the next wait would end after it, wait only until exactly `patience`, ask one last time and return that answer, whatever it is. When an ask happens at second `patience`, it is the last one.
