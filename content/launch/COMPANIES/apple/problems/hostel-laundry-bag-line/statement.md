The hostel laundry keeps a **line of bags**, front to back. A student has at most one bag in the line. Events happen one after another.

- `1 s c`: student `s` gives `c` clothes. If the student has no bag, a new bag with `c` clothes joins at the **back**. If there is a bag, the `c` clothes go into it and it keeps its place. Then, if this bag now has **more than `limit`** clothes, it moves to the back. This happens after **every** give that leaves the bag over the limit.
- `2 s c`: the washer returns `c` clothes of student `s`. They leave the bag, which keeps its place. If the bag now has `0` or fewer clothes, it leaves the line. If the student has no bag, nothing happens.

**Print the line after all events, from front to back.**

Write the function `laundryLine(limit, events)` (in Python: `laundry_line`) that returns the student and the clothes of each bag in order.
