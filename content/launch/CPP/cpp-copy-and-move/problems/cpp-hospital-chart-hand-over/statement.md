A hospital passes patient charts between desks. A chart can be **photocopied** (both desks then have their own) or **handed over** (the readings travel, the old chart stays behind empty).

A class `Stamp` is written for you. It holds the ward number, `stamp.ward`. Copying a `Stamp` prints `stamp copied`. Moving a `Stamp` prints `stamp moved` and leaves ward `0` in the old one.

**Write the class `Chart` and the function `handOver`:**
- `Chart` has a member `Stamp stamp`. `Chart(int ward, int len, int start)` stamps the ward and makes `len` readings `start`, `start+1`, ... with `new int[len]`.
- The copy constructor makes its own readings, copies the stamp, then prints `chart copied W`.
- The move constructor takes the readings **without copying them**, moves the stamp, then prints `chart moved W`. The old chart has `len` `0` and no readings.
- `W` is the ward stamped on the **new** chart.
- `int size() const`, `int get(int p) const`, `void set(int p, int v)`, and a destructor.
- `Chart* handOver(Chart& c)` returns a `new Chart` that takes over everything from `c`.
