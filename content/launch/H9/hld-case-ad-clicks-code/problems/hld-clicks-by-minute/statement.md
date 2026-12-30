**Write a class `Clicks` that counts the clicks on shop ads for a live screen, and tells the billing office which counts to charge.**

Clicks reach you late, twice, or from phones that turn out to be fake. All times are whole seconds. Minute `m` holds the seconds from `60 × m` to `60 × m + 59`, and a click belongs to the minute in which it was **made**.

The program makes one `Clicks(wait, keep)` and calls these methods. `wait` is how many seconds after its end a minute is first sent; `keep` is how old a click may be when it arrives. `now` never goes back.

- `click(now, id, phone, ad, at)`: a click made at `at` arrives at `now`. Return `True` if you count it, else `False`. Do not count it if a click with this `id` was counted before, if it is too old (`now - at > keep`), or if it is fake. A repeat has the same `id`, `phone`, `ad` and `at` as the first.
- `fraud(phone, start, end)`: all clicks of this phone with `start ≤ at ≤ end` are fake, **those counted already and those still to come**. A fake click is in no count. Spans of one phone can overlap. Return nothing.
- `live(ad, minute)`: the count for the screen, as it is at this moment.
- `close(now)`: return the lines for the billing office, as a list of `(minute, ad, count)`, by minute and then by ad name (plain string order). A minute is ready when `now ≥ 60 × (minute + 1) + wait`. For a ready minute and an ad, send a line only if the count now differs from the count last sent for them; if none was ever sent, that is 0. So a late click or a fraud can change a minute already sent: the next `close` sends its whole new count, not the difference, and it may be 0.
- `bill(ad, first, last)`: the clicks the office charges for minutes `first` to `last`, both included. For each minute take the count **last sent** for it, or 0 if none was ever sent, and add them up.

**In Java, C++ and JavaScript.**

- Java and C++: `close` returns a list of `Line`, each with `minute`, `ad` and `count`.
- JavaScript: `close` returns an array of objects `{ minute, ad, count }`.
