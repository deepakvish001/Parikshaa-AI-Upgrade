Write the class template `Parcel<T>` with `static string label(const T& v)` and `static long long fee(const T& v)`:

- A number type (`int` and `long long`): label `NUMBER v D`, where `D` is how many digits `v` has without the minus sign (`0` has 1 digit). Fee `D`.
- `bool`: label `EXPRESS` for `true`, `ORDINARY` for `false`. Fee `25` for express, `5` for ordinary.
- `string`: label `NAME W L`, where `W` is the word in capital letters and `L` its length. Fee `2 * L`.

The program reads the items and also adds up the fees of whole bags of one type.
