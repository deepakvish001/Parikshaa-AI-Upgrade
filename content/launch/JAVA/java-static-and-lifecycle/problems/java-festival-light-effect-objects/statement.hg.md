Class `Effects` likho, `static Effect make(String kind, int k)` ke saath, jo har call par **naya** effect object de. Abstract class `Effect` (`abstract long apply(long x)`) likhi hui hai; effect brightness `x` lekar nayi deta hai.

- `add`: `x + k` do.
- `cap`: `x` aur `k` mein chhota do.
- `rise`: `x + k * c` do, jahan `c` **is object** ko ab tak (is baar samet) kitni baar use kiya.
- `echo`: **is object** ko pichhli baar mila `x` do; pehli baar `k`.

Same kind aur `k` wale do effects alag hain: ek use karne se doosra nahi badalta.
