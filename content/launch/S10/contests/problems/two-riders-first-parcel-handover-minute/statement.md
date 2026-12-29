Find the earliest minute at which two riders can hand over a parcel.

- Meena reaches the hub at minutes `s`, `s + a`, `s + 2a`, and so on.
- Raju reaches it at minutes `t`, `t + b`, `t + 2b`, and so on.
- A rider can **wait at most `d` minutes** for the other.

So a handover is possible when one visit of each are at most `d` minutes apart. It happens at the minute of the later visit.

**For each case, find the earliest such minute, or `-1` if it can never happen.** Only visits from minute `s` (Meena) and `t` (Raju) onwards exist.

Write the function `firstHandover(s, a, t, b, d)` (in Python and C: `first_handover`).
