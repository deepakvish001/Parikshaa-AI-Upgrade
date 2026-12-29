**Write the classes `Doctor` and `Patient`**, so that a patient has at most one doctor and a doctor never has more patients than the limit.

- `Doctor(name, limit)`:
  - `name()`, and `patients()`, a list of `Patient` objects in the order in which they came.
  - `accept(patient)` returns a word. `same`: the patient is already with this doctor. `full`: the doctor has `limit` patients. `ok`: the patient is now with this doctor, last in the list, and no longer with the doctor before.
  - `release(patient)` ends the link. It returns true, or false when the patient is not with this doctor.
  - `handOver(other)` offers the patients to the doctor `other`, one by one from the first to the last, until `other` is full. It returns how many went. Those who find no place stay, in their order. Handing over to oneself returns `0`.
- `Patient(name)`:
  - `name()`, and `doctor()`, the `Doctor` object or null.
  - `moveTo(doctor)` does the same as `doctor.accept(patient)` and returns the same words.
  - `leave()` ends the link. It returns true, or false when there is no doctor.

`same` is checked before `full`. With `same` and `full` **nothing changes**: the patient stays with the present doctor, in the same place of the list.

In Python the methods are `hand_over` and `move_to`. Null is `None` in Python and `nullptr` in C++.
