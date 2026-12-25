Ek sports shop shelf par cricket bats rakhti hai. Bat ki kind **brand aur size dono saath** se pehchaani jaati hai.

**Record `BatKey(String brand, int size)` aur class `Shelf` likho** jo har kind ke bats `HashMap<BatKey, Integer>` se ginti hai.

- `int add(BatKey key, int qty)` shelf par `qty` bats rakhta hai aur us kind ki nayi ginti return karta hai.
- `boolean sell(BatKey key)` ek bat hatata hai aur `true` return karta hai. Agar us kind ka koi bat nahi hai, to kuch nahi badalta aur `false` return karta hai.
- `int count(BatKey key)` us kind ki ginti return karta hai (na ho to `0`).
- `int kinds()` batata hai ki abhi kitni kinds mein **kam se kam ek** bat hai.

Inke aas paas ka program likha hua hai. Wo har request ke liye ek naya `BatKey` object banata hai.
