The compare loop runs the 3 programs again and again with a new seed each time, and stops at the first difference. You can write it as a shell script or inside 1 program.

**The shell loop (C++).** Put `gen.cpp`, `brute.cpp` and `fast.cpp` in 1 folder and save this as `stress.sh`:

```bash
g++ -std=c++17 -O2 gen.cpp -o gen
g++ -std=c++17 -O2 brute.cpp -o brute
g++ -std=c++17 -O2 fast.cpp -o fast
for i in $(seq 1 1000); do
    ./gen $i > in.txt
    ./brute < in.txt > want.txt
    ./fast < in.txt > got.txt
    if ! cmp -s want.txt got.txt; then
        echo "mismatch on seed $i"
        cat in.txt
        echo "brute: $(cat want.txt)  fast: $(cat got.txt)"
        break
    fi
done
```

Run it with `bash stress.sh`. The loop number `i` is the seed, so every round is a new test, and the failing seed is printed, so you can make that test again with `./gen 37 > in.txt`. `cmp -s` compares the 2 files byte by byte and says nothing; `!` means "if they differ". After the loop stops, `in.txt` still holds the failing test. On Windows, run the script in the WSL or MSYS2 terminal from the S3 setup.

The same loop works for Java with `java Gen $i`, `java Brute` and `java Main`. But each `java` command starts a new JVM, which costs about 0.1 s, and every round starts 3 of them. 1000 rounds then take about 5 minutes. For Java, put the loop inside the program.

**The loop inside 1 file.** The brute and the fast solution become 2 functions in the file you submit, and a small loop compares them. C++ hides the loop under `#ifdef LOCAL`. You compile it with `g++ -DLOCAL ...` on your machine; the judge does not define `LOCAL`, so it compiles only the normal reading part:

```cpp
#include <bits/stdc++.h>
using namespace std;

long long brute(const vector<long long>& a) {          // every stretch: slow, surely right
    long long best = LLONG_MIN;
    for (size_t l = 0; l < a.size(); l++) {
        long long s = 0;
        for (size_t r = l; r < a.size(); r++) best = max(best, s += a[r]);
    }
    return best;
}

long long fast(const vector<long long>& a) {           // the solution you will submit
    long long best = 0, cur = 0;
    for (long long x : a) best = max(best, cur = max(0LL, cur + x));
    return best;
}

int main() {
#ifdef LOCAL                                           // only on your machine: g++ -DLOCAL ...
    mt19937 rng(12345);                                // a fixed seed: the same tests on every run
    auto rnd = [&](int lo, int hi) { return uniform_int_distribution<int>(lo, hi)(rng); };
    for (int t = 1; t <= 100000; t++) {
        vector<long long> a(rnd(1, 6));
        for (auto& x : a) x = rnd(-9, 9);
        if (brute(a) != fast(a)) {
            cout << "test " << t << ", a =";
            for (long long x : a) cout << " " << x;
            cout << "\nbrute " << brute(a) << ", fast " << fast(a) << "\n";
            return 0;
        }
    }
    cout << "100000 tests, all match\n";
#else                                                  // the judge: read the input, print the answer
    int n;
    cin >> n;
    vector<long long> a(n);
    for (auto& x : a) cin >> x;
    cout << fast(a) << "\n";
#endif
}
```

Java has no `#ifdef`. Keep `brute` and `fast` as 2 methods of 1 `Main`, and run the loop only when you start it as `java Main stress`. The judge passes no arguments, so it runs the normal part:

```java
import java.io.*;
import java.util.*;

public class Main {
    static long brute(long[] a) {                       // every stretch: slow, surely right
        long best = Long.MIN_VALUE;
        for (int l = 0; l < a.length; l++) {
            long s = 0;
            for (int r = l; r < a.length; r++) best = Math.max(best, s += a[r]);
        }
        return best;
    }

    static long fast(long[] a) {                        // the solution you will submit
        long best = 0, cur = 0;
        for (long x : a) best = Math.max(best, cur = Math.max(0, cur + x));
        return best;
    }

    static void stress() {
        Random rng = new Random(12345);                 // a fixed seed: the same tests on every run
        for (int t = 1; t <= 100000; t++) {
            long[] a = new long[1 + rng.nextInt(6)];
            for (int i = 0; i < a.length; i++) a[i] = -9 + rng.nextInt(19);
            if (brute(a) != fast(a)) {
                System.out.println("test " + t + ", a = " + Arrays.toString(a));
                System.out.println("brute " + brute(a) + ", fast " + fast(a));
                return;
            }
        }
        System.out.println("100000 tests, all match");
    }

    public static void main(String[] args) throws IOException {
        if (args.length > 0 && args[0].equals("stress")) { stress(); return; }   // java Main stress
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(br.readLine().trim());
        StringTokenizer st = new StringTokenizer(br.readLine());
        long[] a = new long[n];
        for (int i = 0; i < n; i++) a[i] = Long.parseLong(st.nextToken());
        System.out.println(fast(a));
    }
}
```

The in-program loop is also much faster: 10^5 tests run in well under 1 second, because nothing is started again and no file is written.

**Worked example 1: a stress run that finds a real bug.** The task is the largest sum of a non-empty stretch `a[l..r]`. The fast solution is Kadane's idea, but it starts with `best = 0`. The program below runs the loop with seed 2026 on n from 1 to 6 and values from -9 to 9. It stops at test 2: n = 1 and a = -6. The brute says -6, the fast solution says 0, because a stretch must have at least 1 value and 0 is not a sum of any stretch here. The fixed version starts `best` at `a[0]` and takes `cur = max(x, cur + x)`; with the same seed it passes all 1000 tests.
