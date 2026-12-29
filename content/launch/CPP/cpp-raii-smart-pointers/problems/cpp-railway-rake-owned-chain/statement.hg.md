Class `Rake` likho: train coaches ki front se back tak chain. Diya hua: `struct Coach { int no; std::unique_ptr<Coach> next; }`, `Coach(no)` se banta hai; `Coach::alive` maujood coaches ginta hai.

- `void addFront(int no)`, `void addBack(int no)`: ek naya coach.
- `void removeFront()`: front coach ho to destroy.
- `void reverse()`: order ulta.
- `void removeAll(int no)`: is number ke saare coaches destroy.
- `void couple(Rake& other)`: `other` ke saare coaches, order mein, is rake ke peechhe, aur `other` khaali. Rake ko khud se jodna kuch nahi karta.
- `int length() const`, `int front() const`, `int back() const` (khaali ho to `-1`).
- `std::vector<int> numbers() const`: front se back.

`reverse`, `couple` aur `removeAll` **maujood coaches hi hilayein**: naya coach na bane. Destroy hua rake apne coaches destroy karta hai.
