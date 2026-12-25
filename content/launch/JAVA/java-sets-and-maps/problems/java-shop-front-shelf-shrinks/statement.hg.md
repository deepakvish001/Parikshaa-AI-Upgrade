Ek dukaan mein do front shelves hain. Har ek par seemit items aate hain. Item rakhne, dobara rakhne ya dekhne par *use* hota hai. Jagah na ho to sabse pehle use hua (sabse purana) item godown wapas jaata hai.

**Class `Shelf` likho**, constructor `Shelf(int room)` ke saath.
- `String place(String item, int price)` item ko is price ke saath rakhta hai, ya uska price badalta hai. Agar ab shelf par `room` se zyada items hain, to sabse purana use hua item jaata hai. Uska naam do, ya koi na gaya ho to `null`.
- `int use(String item)` shelf par maujood item ka price deta hai aur ise use ginta hai, ya `-1` deta hai.
- `List<String> resize(int room)` nayi jagah set karta hai. Jab tak items zyada hain, sabse purana use hua jaata hai. Jaane wale naam jaane ke order mein do.
- `int count()` batata hai ki shelf par kitne items hain.

Program dono shelves ke liye ek ek `Shelf` banata hai aur commands padhta hai.
