A city has `n` corners and `m` two-way lanes. Riding one lane takes 1 minute and uses 1 unit of battery. A full battery holds `b` units, and you cannot ride a lane with an empty one.

At `k` of the corners there is a swap shop. Standing there, you **may** swap your battery for a full one. A swap takes 1 minute.

Ravi starts at corner `1` with a full battery and must deliver at corner `n`. **Find the fewest minutes he needs.** He may pass any corner and lane many times. If he cannot get there, the answer is `-1`.

Write the function `fewestMinutes(n, lanes, shops, b)` (in Python and C: `fewest_minutes`) that returns this number.
