A library has members `1` to `n`, and a member may hold at most `limit` books. The desk program complains by throwing **two classes that you write**.

`class LimitError`, derived from `std::runtime_error`:
- constructor `LimitError(int member, int extra)`, where `extra` is how many books are over the limit;
- `what()` gives `member M is over by E`;
- `int member() const` and `int extra() const` give the two numbers.

`class NoMember`, derived **directly from `std::exception`**:
- constructor `NoMember(int id)`;
- `what()` gives `no member X`;
- `int id() const` gives the number.

The rest is written for you. It throws these objects, catches them as your class or as a standard base class, keeps copies of every `LimitError`, and at the end shows the copy with the largest `extra` (the earliest one if several tie).
