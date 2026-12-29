Class template `Ward<T, N>` likho: hospital ward jahan patients aane ke order mein jaate hain. `T` patient ka type aur `N` beds ki ginti.

Ward 1 token numbers (`int`) 4 beds mein, ward 2 names (`string`) 4 beds mein, ward 3 lambi record ids (`long long`) 2 beds mein rakhta hai. Isliye `T` default `int` aur `N` default `4` ho: program `Ward<>`, `Ward<string>` aur `Ward<long long, 2>` declare karta hai.

- `bool admit(const T& p)`: bed khaali ho to patient lo aur `true` do; warna kuch mat badlo, `false`.
- `bool discharge(T& out)`: ward khaali na ho to sabse purane patient ko `out` mein daalo, hatao aur `true` do; warna `false`.
- `int freeBeds() const`: khaali beds.
