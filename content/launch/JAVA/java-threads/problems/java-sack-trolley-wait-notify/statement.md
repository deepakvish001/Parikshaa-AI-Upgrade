On a railway platform, porters put mail sacks on a trolley that has room for `c` sacks, and loaders take them off. Sacks leave in the order they came (oldest first).

**Write the class `Trolley`** with a constructor `Trolley(int c)` and two methods that use `wait` and `notifyAll` on the trolley itself:

- `synchronized void put(int weight) throws InterruptedException`: while `c` sacks are on the trolley, wait. Then add the sack.
- `synchronized int take() throws InterruptedException`: while the trolley is empty, wait. Then remove the oldest sack and return its weight.

The program around it is written for you. In each turn several porters or several loaders arrive together, each in a thread of their own. After each turn the program also wakes every sleeper once: a thread that still cannot work must sleep again.
