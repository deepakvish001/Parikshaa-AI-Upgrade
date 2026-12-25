A hospital has one doctor. No real clock is used: time is a number of minutes that only the commands move forward.

**Write the class `Doctor`.** `using Done = tuple<long long, int, long long>;` holds (finish time, patient id, minutes waited). `enum class State { Idle, Busy };` is for your use.

- `void arrive(long long t, int id, int urgency, int minutes)`: a patient comes at time `t` and needs `minutes` with the doctor. An idle doctor starts at once.
- `optional<Done> advance(long long upto)`: if the current visit ends at or before `upto`, finish it and return it. Otherwise return `nullopt`. The next patient starts **at the moment the visit ended**.
- `int waiting() const`: patients who have come and not yet started.

The next patient is the one with the highest urgency (`3` beats `1`); among equals, the one who came first. A visit is never interrupted. The program calls `advance(t)` until it gives `nullopt` **before** it calls `arrive` at time `t`. So a visit ending at `t` chooses its next patient without the one arriving at `t`.
