A hospital has two small wards. Beds in a ward are numbered from `1`, and each bed is empty or holds one patient.

**Write the classes `Bed` and `Ward`.** A `Ward` keeps an array of `Bed` objects.

- `Ward(int n)`: `n` empty beds.
- `int admit(String name)`: gives the empty bed with the smallest number and returns that number. Returns `-1` if the name is already in this ward or no bed is empty.
- `int discharge(String name)`: empties the bed of that patient and returns its number, or `-1` if the name is not in this ward.
- `public String toString()`: all beds in order, as `number:name` or `number:-` when empty, separated by single spaces.

The same name may be in both wards. `main` is written for you.
