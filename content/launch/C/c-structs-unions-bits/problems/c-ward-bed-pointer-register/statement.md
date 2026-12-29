**Write `Patient`, `Bed`, `Ward`, `Hospital` and these functions** for `w` wards of `b` beds. A patient has `id`, `name` and `days`; a bed holds one patient or none. `Bed` has `int ward`, `int number`, `int used`, `Patient patient`. Wards and beds are numbered from 1. The program keeps one `Hospital h`.

- `void initHospital(Hospital *h, int w, int b)`
- `Bed *admit(Hospital *h, int id, const char *name, int ward)`: the free bed with the smallest number in that ward, days 0. `NULL` if the ward is full or the `id` is already in a bed.
- `Bed *findBed(Hospital *h, int id)`: the patient's bed, or `NULL`.
- `int discharge(Hospital *h, int id)`: frees the bed and returns the days, or `-1` if the `id` is not there.
- `Bed *transfer(Hospital *h, int id, int ward)`: moves the patient, with name and days, to the smallest free bed in `ward`. If already in that ward, nothing moves and that bed is returned. `NULL` if the `id` is not there or the ward is full.
- `int swapBeds(Hospital *h, int x, int y)`: the two patients change beds; returns `1`, or `0` if one is not there.
- `int wardCount(const Hospital *h, int ward)`: the number of used beds.
