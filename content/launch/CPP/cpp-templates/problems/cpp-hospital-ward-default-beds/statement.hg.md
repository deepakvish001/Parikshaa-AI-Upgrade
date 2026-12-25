Ek hospital mein teen wards hain. Patient ward se usi order mein jaate hain jis order mein aaye the. Ward 1 token number (`int`) rakhta hai aur usme 4 beds hain, ward 2 patient ke naam (`string`) rakhta hai aur usme 4 beds hain, ward 3 lambi record id (`long long`) rakhta hai aur usme 2 beds hain.

**Class template `Ward<T, N>` likho.** `T` patient ka type hai aur `N` beds ki ginti. `T` by default `int` aur `N` by default `4` hona chahiye, kyunki program wards ko `Ward<>`, `Ward<string>` aur `Ward<long long, 2>` likh kar banata hai.

Isme ye members chahiye:
- `bool admit(const T& p)`: agar bed khaali hai to patient ko le leta hai aur `true` lautata hai; warna kuch nahi badalta aur `false` lautata hai.
- `bool discharge(T& out)`: agar ward khaali nahi hai to sabse purane patient ko `out` mein daalta hai, use hata deta hai aur `true` lautata hai; warna `false` lautata hai.
- `int freeBeds() const`: khaali beds ki ginti.

Class ke aas paas ka program requests padhta hai aur jawab print karta hai.
