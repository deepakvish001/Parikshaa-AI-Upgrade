Write the classes `Bed` and `Ward`; a `Ward` keeps an array of `Bed` objects. Beds are numbered from `1`, and each is empty or holds one patient.

- `Ward(int n)`: `n` empty beds.
- `int admit(String name)`: give the empty bed with the smallest number and return that number. Return `-1` if the name is already in this ward or no bed is empty.
- `int discharge(String name)`: empty that patient's bed and return its number, or `-1` if the name is not in this ward.
- `public String toString()`: all beds in order, as `number:name` or `number:-` when empty, separated by single spaces.

There are two wards, and the same name may be in both. `main` is written.
