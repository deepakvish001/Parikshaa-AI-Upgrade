A hostel has `m` washing machines, numbered `0` to `m - 1`, and `k` students with clothes to wash. Each student is one thread.

**Write the class `LaundryRoom`.**

- `LaundryRoom(int m)` starts with all `m` machines free.
- `void wash(const function<void(int)>& run)` waits until a machine is free, takes it, calls `run(machine)` with its number, and then gives the machine back.

Two washes may never use one machine at the same time. Washing is slow, so students on **different machines must wash at the same time**: do not hold the mutex while `run` works.

Use `std::mutex` with `std::unique_lock`, and `CondVar` in place of `std::condition_variable` (same `wait`, `notify_one`, `notify_all`).

The program around the class is written for you. For each day it prints the total minutes washed, the largest number of students washing at once, and whether two ever shared a machine.
