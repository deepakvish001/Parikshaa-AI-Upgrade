Ek over ki balls ki class banao, jise reader dekh sake par **badal na sake**.

**Class `Over` likho.** Naye over mein koi ball nahi hoti. Usme hai:

- `void bowl(int r)`: `r` runs wali ek ball record karta hai. Over mein sirf `6` balls aati hain: uske baad `bowl` kuch nahi karta.
- `int balls() const`: record hui balls.
- `int runs() const`: unka total.
- `int boundaries() const`: balls jinme exactly `4` ya exactly `6` runs aaye.
- `bool maiden() const`: `true` sirf tab jab saari `6` balls record hon aur total `0` ho.

Class ke aas paas ka program likha hua hai. Uske `report` function ko `const Over&` milta hai, isliye wo sirf `const` wale methods call kar sakta hai.
