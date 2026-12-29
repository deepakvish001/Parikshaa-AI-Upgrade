**Abstract class `Coach`, classes `Sleeper` aur `Chair`, aur function `copyRake` likho**, jo train ko coach dar coach copy kare taaki asli train ki baad wali booking copy na badle.

`Coach(cap)` mein `cap` seats hain, koi booked nahi. Iske functions:

- `bool book(int k)`: itni seats khaali hon to `k` aur seats book karta hai aur `true` deta hai; warna kuch nahi badalta aur `false` deta hai.
- `int taken() const`: booked seats.
- `int fare() const`: pure virtual. `Sleeper` har booked seat par `500` kamata hai. `Chair` har booked seat par `300`, aur sab seats booked hon to ek baar `1000` aur.
- `unique_ptr<Coach> clone() const`: pure virtual; usi type ka naya coach, usi booking ke saath.

`copyRake(rake)` `const vector<unique_ptr<Coach>>&` leta hai aur naya vector deta hai jismein har coach ka clone ho, usi order mein.
