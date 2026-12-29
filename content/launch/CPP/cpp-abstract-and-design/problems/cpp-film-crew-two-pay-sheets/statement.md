**Write the class `Crew` and the class `Stunt` built on it, and two functions.** A crew member is paid by the day; a stunt artist also gets a risk fee for every stunt.

- `Crew(rate)`: the virtual function `int pay(int days) const` gives `rate * days`.
- `Stunt(rate, stunts, fee)`: its `pay` gives `rate * days + stunts * fee`.
- `int payOnCopy(Crew c, int days)` takes its argument **by value** and returns `c.pay(days)`.
- `int payOnOriginal(const Crew& c, int days)` takes it by reference and returns `c.pay(days)`.

The program around them keeps a `vector<Crew>` (the paper sheet) and a `vector<unique_ptr<Crew>>` (the real list) and prints both results for each question.
