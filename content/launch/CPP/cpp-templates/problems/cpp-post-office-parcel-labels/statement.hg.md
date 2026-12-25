Post office ki ek machine alag alag cheezon ke liye label aur fee banati hai. Sab numbers ek jaise chalte hain, par haan ya na wale jawab aur naam ke apne rules hain.

**Class template `Parcel<T>` likho** jisme do static functions hon, `static string label(const T& v)` aur `static long long fee(const T& v)`:
- Number type ke liye (program `int` aur `long long` use karta hai): label `NUMBER v D` hai jahan `D` batata hai ki `v` mein kitne digits hain, minus sign ko chhod kar; `0` mein 1 digit hai. Fee `D` hai.
- `bool` ke liye: `true` ka label `EXPRESS` aur `false` ka `ORDINARY`. Express ki fee `25` aur ordinary ki `5` hai.
- `string` ke liye: label `NAME W L` hai jahan `W` capital letters mein word aur `L` uski length hai. Fee `2 * L` hai.

Class ke aas paas ka program items padhta hai, aur ek type ke poore bag ki fees bhi jodta hai.
