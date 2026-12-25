Meena and Raju are delivery riders. Meena reaches the hub at minutes `s`, `s + a`, `s + 2a`, and so on. Raju reaches it at minutes `t`, `t + b`, `t + 2b`, and so on. Each visit is over in a moment, but the control room lets a rider **wait at most `d` minutes** for the other one.

So a handover can happen when one visit of Meena and one visit of Raju are at most `d` minutes apart. It happens at the minute of the later of these two visits.

**For each case, find the earliest minute at which a handover can happen, or `-1` if it can never happen.** Only visits from minute `s` (Meena) and `t` (Raju) onwards exist.

Write the function `firstHandover(s, a, t, b, d)` (in Python and C: `first_handover`).
