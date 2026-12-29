**Find the latest minute at which a pharmacist can start mixing so that every dose is ready by minute `D`.** She cannot start before minute `0`. If even starting at minute `0` is too late, the answer is `-1`.

- There are `n` doses. Dose `i` is mixed for `mix[i]` minutes. Then it must stand for `rest[i]` minutes before it may be packed. Packing takes no time.
- One dose is mixed at a time, without stopping in the middle. The doses may be mixed in any order.
- A standing dose needs nothing from her, so any number of doses can stand while she mixes another.

Write the function `latestStart(D, mix, rest)` (in Python and C: `latest_start`) that returns this minute.
