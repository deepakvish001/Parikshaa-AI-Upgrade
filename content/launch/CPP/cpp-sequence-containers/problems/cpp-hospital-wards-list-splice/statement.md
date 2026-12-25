A hospital has `w` wards, each with a waiting line kept as a `list<Patient>`. A `Patient` **cannot be copied or moved**: it has one record, and the desk keeps an iterator to it for the whole day.

**Write these four functions:**

- `list<Patient>::iterator admit(list<Patient>& ward, int id)`: makes a new patient at the end of the ward and returns an iterator to it.
- `void moveAll(list<Patient>& from, list<Patient>& to)`: the whole line of `from` goes to the end of `to`.
- `void rushFront(list<Patient>& from, list<Patient>& to)`: the first patient of `from` goes to the front of `to`.
- `void moveLast(list<Patient>& from, list<Patient>& to, int k)`: the last `k` patients of `from` go to the end of `to`, in the same order. If `from` has fewer than `k`, all of them go.

For `moveAll` and `moveLast`, if `from` and `to` are the same ward, nothing changes. `rushFront` within one ward leaves the line as it was. An empty `from` changes nothing. Lines can be very long, so moving a whole line must not take one step for each patient.

The program around them is written for you. Patients get the numbers `1, 2, 3, …` in the order they are admitted.
