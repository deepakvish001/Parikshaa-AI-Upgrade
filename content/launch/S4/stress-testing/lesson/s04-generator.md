A **seed** is the number a random generator starts from. The same seed always gives the same numbers. That is what you want: when seed 37 makes a failing test, you can run `gen 37` again and get the same test back, as many times as you need while you fix the bug.

**C++.** Use `mt19937` with the seed, and `uniform_int_distribution<int>(lo, hi)` for a number from `lo` to `hi`, both ends included:

```cpp
#include <bits/stdc++.h>
using namespace std;

int main(int argc, char* argv[]) {
    mt19937 rng(atoi(argv[1]));                        // the seed comes from the command line
    auto rnd = [&](int lo, int hi) { return uniform_int_distribution<int>(lo, hi)(rng); };
    int n = rnd(1, 6);                                 // small n first
    cout << n << "\n";
    for (int i = 0; i < n; i++) cout << rnd(-9, 9) << (i + 1 < n ? " " : "\n");
}
```

Why not `rand()`? 3 reasons. On some compilers, Windows ones among them, `RAND_MAX` is only 32767, so `rand() % 100000` never gives a value above 32767. `rand() % k` gives the small values a little more often than the big ones. And `rand()` has 1 hidden state for the whole program, set by `srand`, which is easy to reset by mistake.

**Java.** Use `new Random(seed)`. `nextInt(bound)` gives a number from 0 to bound - 1, so a number from `lo` to `hi` is `lo + rng.nextInt(hi - lo + 1)`:

```java
import java.util.*;

public class Gen {
    public static void main(String[] args) {
        Random rng = new Random(Long.parseLong(args[0]));     // the seed comes from the command line
        int n = 1 + rng.nextInt(6);                            // nextInt(6) is 0..5, so n is 1..6
        StringBuilder sb = new StringBuilder().append(n).append("\n");
        for (int i = 0; i < n; i++) sb.append(-9 + rng.nextInt(19)).append(i + 1 < n ? " " : "\n");
        System.out.print(sb);
    }
}
```

**Will the same seed give the same test everywhere?** In Java, yes: the steps of `Random` are fixed by the language, on every JVM. In C++ the numbers of `mt19937` are fixed by the standard, but `uniform_int_distribution` may turn them into different values with another compiler's library. So a seed brings a test back on your own machine. To share a failing test with a teammate, share the input file.

> **Note:** C++ `mt19937` and Java `Random` make different numbers from the same seed. The runnable examples in this lesson must print the same lines in both languages, so they use a tiny generator of their own, written the same way in both: `s = s * 6364136223846793005 + 1442695040888963407` in 64 bits, then the top 31 bits. In your own stress tests use `mt19937` or `Random`.
