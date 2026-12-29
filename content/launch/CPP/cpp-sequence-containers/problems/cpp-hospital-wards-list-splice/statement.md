Write four functions on waiting lines kept as `list<Patient>`, one per ward. A `Patient` **cannot be copied or moved**, and the desk keeps an iterator to it all day.

- `list<Patient>::iterator admit(list<Patient>& ward, int id)`: make a new patient at the end of the ward and return an iterator to it.
- `void moveAll(list<Patient>& from, list<Patient>& to)`: the whole line of `from` goes to the end of `to`.
- `void rushFront(list<Patient>& from, list<Patient>& to)`: the first patient of `from` goes to the front of `to`.
- `void moveLast(list<Patient>& from, list<Patient>& to, int k)`: the last `k` patients of `from` go to the end of `to`, in the same order; all of them if fewer than `k`.

If `from` and `to` are the same ward, `moveAll` and `moveLast` change nothing, and `rushFront` leaves the line as it was. An empty `from` changes nothing. Lines can be very long, so moving a whole line must not take one step per patient.

There are `w` wards; patients get numbers `1, 2, 3, …` as admitted.
