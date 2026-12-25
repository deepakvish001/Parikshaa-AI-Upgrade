A radio show keeps a playlist that starts empty. Each song has a **beat code**. You get `q` events:

- `1 x`: add one song with code `x`.
- `2 x`: remove one song with code `x` (at least one is on the playlist).
- `3 x k`: a listener asks for code `x`. A song with code `y` **mixes well** if `gcd(x, y) ≤ k`.

**For every event of type 3, find how many songs on the playlist mix well.** Equal codes are different songs. On an empty playlist the answer is `0`. There is at least one event of type 3.

Write the function `mixCounts(events)` (in Python and C: `mix_counts`) that returns the answers in order.
