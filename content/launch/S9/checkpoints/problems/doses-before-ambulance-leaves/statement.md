A pharmacist must send `n` doses with an ambulance that leaves at minute `D`. Dose `i` is first mixed by her for `mix[i]` minutes. Then it must stand on the table for `rest[i]` minutes before it may be packed. Packing takes no time.

She mixes one dose at a time and does not stop in the middle of a dose. A dose that is standing needs nothing from her, so any number of doses can stand while she mixes another. She may mix the doses in any order.

**What is the latest minute at which she can start mixing, so that every dose is ready by minute `D`?** She cannot start before minute `0`. If even starting at minute `0` is too late, the answer is `-1`.

Write the function `latestStart(D, mix, rest)` (in Python and C: `latest_start`) that returns this minute.
