Upar ki table sabse zyada use hone wale math auzaar dikhati hai. C++ me inhe `#include <cmath>` chahiye (aur `abs`, `min`, `max` ke liye `<cstdlib>` ya `<algorithm>`); Java me sab `Math` me hain, jo hamesha maujood hai.

- `abs(-7)` 7 hai: zero se doori.
- `min(4, 9)` 4 hai aur `max(4, 9)` 9. Ye do values ke liye kaam karte hain; S1 ke loops inhe bahut values tak le jaayenge.
- `sqrt(49.0)` 7.0 hai, ek **double**.
- `pow(a, b)` bhi **double** lautata hai. Poore numbers ki power ke liye ye jaal hai: `(int) pow(10, 2)` 100 hona chahiye, par kyunki doubles hamesha bilkul sahi nahi hote, kuch systems par ye 99.999… aa sakta hai aur cast use 99 kar deta hai. **Poore numbers ki power ke liye guna karo**: `y * y * y`, `1LL *` ke saath jab ye 2·10^9 paar kar sake. Loops (S1 me aage) badi powers karenge.

Udaharan 3 input `-7 3` par `abs`, `min`, `max`, `sqrt` aur ek integer cube use karta hai.
