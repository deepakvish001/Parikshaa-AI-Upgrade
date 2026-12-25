A hospital has three wards. Patients leave a ward in the order they came in. Ward 1 keeps token numbers (`int`) and has 4 beds, ward 2 keeps patient names (`string`) and has 4 beds, ward 3 keeps long record ids (`long long`) and has 2 beds.

**Write the class template `Ward<T, N>`.** `T` is the type of a patient and `N` the number of beds. `T` must be `int` by default and `N` must be `4` by default, because the program declares the wards as `Ward<>`, `Ward<string>` and `Ward<long long, 2>`.

It needs these members:
- `bool admit(const T& p)`: if a bed is free, takes the patient and returns `true`; otherwise changes nothing and returns `false`.
- `bool discharge(T& out)`: if the ward is not empty, puts the patient who has been in longest into `out`, removes that patient and returns `true`; otherwise returns `false`.
- `int freeBeds() const`: the number of free beds.

The program around the class reads the requests and prints the answers.
