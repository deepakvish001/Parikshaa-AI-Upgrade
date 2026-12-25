Ek chitthi `k` offices se ek ke baad ek guzarti hai. Har office chitthi ke liye apna code padhta hai aur `100` ko usse divide karta hai. Jo code number nahi hai, ya code `0`, chitthi ko rok deta hai. Head office ko poora raasta aur asli wajah chahiye.

**Teen cheezein likho.**

- Class `DeliveryException`, ek checked exception. `new DeliveryException(office, cause)` ka message office ka naam hai aur wo `cause` rakhta hai.
- `static void deliver(String[] offices, String[] codes, int i) throws DeliveryException` office `i` par kaam karta hai: `100 / Integer.parseInt(codes[i])` karta hai aur phir office `i + 1` par jaata hai, agar ho. Office `i` ke andar jo bhi galat ho, uska apna kaam ya baad ka office, is method se office `i` ki **nayi** `DeliveryException` ban kar nikle, aur jo pakda gaya wo uska cause ho.
- `static String report(Throwable e)` causes mein neeche utarta hai. Saari `DeliveryException` ke messages ` > ` se jod kar, phir ` : ` aur pehle aise cause ka simple class name return karta hai jo `DeliveryException` nahi hai.
