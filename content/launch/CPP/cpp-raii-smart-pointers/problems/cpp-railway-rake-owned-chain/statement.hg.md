Ek railway yard mein do rakes hain, har ek aage se peeche coaches ki chain.

**Class `Rake` likho.** Program tumhe `struct Coach { int no; std::unique_ptr<Coach> next; }` deta hai, jo `Coach(no)` se banta hai; `Coach::alive` maujood coaches ginta hai. Tumhari class ye deti hai:

- `void addFront(int no)`, `void addBack(int no)`: ek naya coach.
- `void removeFront()`: aage wala coach destroy karta hai, agar ho.
- `void reverse()`: order ulta ho jaata hai.
- `void removeAll(int no)`: is number wala har coach destroy karta hai.
- `void couple(Rake& other)`: `other` ke saare coaches, usi order mein, is rake ke peeche jud jaate hain, aur `other` khaali ho jaata hai. Rake ko khud se jodna kuch nahi karta.
- `int length() const`, `int front() const`, `int back() const` (khaali ho to `-1`).
- `std::vector<int> numbers() const`: aage se peeche.

`reverse`, `couple` aur `removeAll` ko **maujood coaches hi move** karne hain: koi naya coach nahi banta. Destroy hota rake apne coaches destroy karta hai.
