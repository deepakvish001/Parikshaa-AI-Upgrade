Write the class `Rake`, a chain of train coaches from front to back. Given: `struct Coach { int no; std::unique_ptr<Coach> next; }`, made with `Coach(no)`; `Coach::alive` counts existing coaches.

- `void addFront(int no)`, `void addBack(int no)`: one new coach.
- `void removeFront()`: destroy the front coach, if any.
- `void reverse()`: turn the order around.
- `void removeAll(int no)`: destroy every coach with this number.
- `void couple(Rake& other)`: all coaches of `other`, in order, go to the back of this rake, and `other` becomes empty. Coupling a rake to itself does nothing.
- `int length() const`, `int front() const`, `int back() const` (`-1` if empty).
- `std::vector<int> numbers() const`: front to back.

`reverse`, `couple` and `removeAll` must **move the existing coaches**: no new coach is made. A destroyed rake destroys its coaches.
