Write the class template `Ward<T, N>`, a hospital ward where patients leave in the order they came in. `T` is the patient type and `N` the number of beds.

Ward 1 keeps token numbers (`int`) in 4 beds, ward 2 keeps names (`string`) in 4 beds, ward 3 keeps long record ids (`long long`) in 2 beds. So `T` must be `int` by default and `N` `4` by default: the program declares `Ward<>`, `Ward<string>` and `Ward<long long, 2>`.

- `bool admit(const T& p)`: if a bed is free, take the patient and return `true`; else change nothing and return `false`.
- `bool discharge(T& out)`: if not empty, put the patient who has been in longest into `out`, remove them and return `true`; else return `false`.
- `int freeBeds() const`: the number of free beds.
