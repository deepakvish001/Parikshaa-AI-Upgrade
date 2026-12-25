The hostel mess has `s` rotis left. Students at different windows ask for rotis at the same time, each window in its own thread.

**Write the class `RotiCounter`.** It is made as `RotiCounter(store)`, where `store.get()` reads the number of rotis left and `store.put(v)` writes it. Its method `take(k)` does this: if at least `k` rotis are left, it removes `k` and returns `True`; otherwise it changes nothing and returns `False`. Two threads may call `take` together, and the answers must be as if one call ran completely before the other.

The program around the class is written for you. It takes the requests in pairs: 1 and 2, then 3 and 4, and so on. The second request of a pair may arrive while the first is still being served, and then it counts as the later one. A program that can never go on prints `STUCK`.
