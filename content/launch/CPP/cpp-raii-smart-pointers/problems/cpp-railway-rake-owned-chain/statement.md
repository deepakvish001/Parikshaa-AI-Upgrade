A railway yard has two rakes, each a chain of coaches from front to back.

**Write the class `Rake`.** The program gives you `struct Coach { int no; std::unique_ptr<Coach> next; }`, made with `Coach(no)`; `Coach::alive` counts the coaches that exist. Your class offers:

- `void addFront(int no)`, `void addBack(int no)`: one new coach.
- `void removeFront()`: destroys the front coach, if any.
- `void reverse()`: the order turns around.
- `void removeAll(int no)`: destroys every coach with this number.
- `void couple(Rake& other)`: all coaches of `other`, in order, go to the back of this rake, and `other` becomes empty. Coupling a rake to itself does nothing.
- `int length() const`, `int front() const`, `int back() const` (`-1` if empty).
- `std::vector<int> numbers() const`: front to back.

`reverse`, `couple` and `removeAll` must **move the coaches that exist**: no new coach is made. A rake that is destroyed destroys its coaches.
