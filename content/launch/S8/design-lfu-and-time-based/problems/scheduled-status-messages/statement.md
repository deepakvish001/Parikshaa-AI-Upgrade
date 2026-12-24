A chat app lets people plan their status ahead. A planned entry says: from `time` on, `person` shows `status`. It stays until that person's next planned time. People add and delete entries **in any order of time**.

- `schedule(person, time, status)`: add the entry. If the person already has an entry at exactly this `time`, replace its status. Return `1` if an entry was replaced, otherwise `0`.
- `cancel(person, time)`: delete the person's entry at exactly this `time`. Return `1` if there was one, otherwise `0`.
- `statusAt(person, time)`: return the status of the person's latest entry whose time is **not after** `time`, or `0` if there is no such entry. Statuses are positive numbers.

**Write the class `StatusPlan`** with the constructor `StatusPlan()` and these three methods. Do not read through all of a person's entries for a question. In Python and C the method `statusAt` is named `status_at` (C also: `plan_new`).
