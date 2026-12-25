A hospital has `w` wards with `b` beds each. A patient has an `id`, a `name` and a count of `days`. A bed lies inside a ward and holds one patient or none.

**Write the types `Patient`, `Bed`, `Ward`, `Hospital` and the functions below.** `Bed` has `int ward`, `int number`, `int used` and `Patient patient`. Wards and beds are numbered from 1. The program keeps one `Hospital h`.

- `void initHospital(Hospital *h, int w, int b)`
- `Bed *admit(Hospital *h, int id, const char *name, int ward)`: the free bed with the smallest number in that ward, days 0. `NULL` if the ward is full or the `id` is already in a bed.
- `Bed *findBed(Hospital *h, int id)`: the bed of the patient, or `NULL`.
- `int discharge(Hospital *h, int id)`: frees the bed and returns the days, or `-1` if the `id` is not there.
- `Bed *transfer(Hospital *h, int id, int ward)`: moves the patient, with name and days, to the free bed with the smallest number in `ward`. If the patient is already in that ward, nothing moves and that bed is returned. `NULL` if the `id` is not there or the ward is full.
- `int swapBeds(Hospital *h, int x, int y)`: the two patients change beds; returns `1`, or `0` if one of them is not there.
- `int wardCount(const Hospital *h, int ward)`: the number of used beds.
