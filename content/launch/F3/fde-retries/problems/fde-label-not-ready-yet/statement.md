Keep asking the courier for a parcel label, less and less often, until it is ready or your patience ends.

The courier prints the label in the background. A book shop's program asked every second and was blocked, but the packer should not wait for nothing either.

**Write `wait_for_label(courier, first, top, patience)`.** `courier` is given to you:

- `courier.ask()` returns `"queued"`, `"making"`, `"ready"` or `"failed"`. Asking takes no time.
- `courier.now()` is the number of seconds since the start.
- `courier.sleep(s)` waits `s` seconds.

Rules:

1. Ask at once, at second 0. `"ready"` and `"failed"` are final. After any other answer wait, then ask again.
2. The first wait is `first` seconds. Every next wait is double the one before, but never more than `top`.
3. When an answer is **different from the answer before**, the next wait is `first` again, and it doubles from there.
4. If the next wait would end after second `patience`, wait only until exactly `patience`. An ask at second `patience` is the last one.

**Return the last answer, whatever it is.**
