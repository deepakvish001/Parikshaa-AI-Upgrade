Class template `Parcel<T>` likho, `static string label(const T& v)` aur `static long long fee(const T& v)` ke saath:

- Number type (`int` aur `long long`): label `NUMBER v D`, jahan `D` minus sign chhod kar `v` ke digits hain (`0` mein 1 digit). Fee `D`.
- `bool`: `true` par label `EXPRESS`, `false` par `ORDINARY`. Express fee `25`, ordinary `5`.
- `string`: label `NAME W L`, jahan `W` capital letters mein word aur `L` uski length. Fee `2 * L`.

Program items padhta hai aur ek type ke poore bags ki fees bhi jodta hai.
