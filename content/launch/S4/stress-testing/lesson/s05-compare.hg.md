Compare loop 3 programs ko baar-baar, har baar naye seed ke saath chalata hai, aur pehle farq par rukta hai. Tum ise shell script ki tarah ya 1 program ke andar likh sakte ho.

**Shell loop (C++).** `gen.cpp`, `brute.cpp` aur `fast.cpp` ko 1 folder me rakho aur ise `stress.sh` naam se save karo:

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

Ise `bash stress.sh` se chalao. Loop number `i` hi seed hai, to har round naya test hai, aur failing seed print hota hai, to tum wo test `./gen 37 > in.txt` se dobara bana sakte ho. `cmp -s` 2 files ko byte by byte compare karta hai aur kuch nahi bolta; `!` ka matlab hai "agar wo alag hon". Loop rukne ke baad bhi `in.txt` me failing test pada rehta hai. Windows par script ko S3 setup wale WSL ya MSYS2 terminal me chalao.

Yahi loop Java ke liye `java Gen $i`, `java Brute` aur `java Main` ke saath chalta hai. Par har `java` command naya JVM shuru karti hai, jisme lagbhag 0.1 s lagte hain, aur har round 3 shuru karta hai. Tab 1000 rounds me lagbhag 5 minute lagte hain. Java ke liye loop program ke andar rakho.

**1 file ke andar loop.** Brute aur tez solution us file me 2 functions ban jaate hain jo tum submit karte ho, aur ek chhota loop unhe compare karta hai. C++ loop ko `#ifdef LOCAL` ke neeche chhupaata hai. Tum ise apni machine par `g++ -DLOCAL ...` se compile karte ho; judge `LOCAL` define nahi karta, to wo sirf normal padhne wala hissa compile karta hai:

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

Java me `#ifdef` nahi hai. `brute` aur `fast` ko 1 `Main` ke 2 methods rakho, aur loop sirf tab chalao jab tum ise `java Main stress` se shuru karo. Judge koi argument nahi deta, to wo normal hissa chalata hai:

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

Program ke andar wala loop bahut tez bhi hai: 10^5 tests 1 second se kaafi kam me chal jaate hain, kyunki kuch dobara shuru nahi hota aur koi file nahi likhi jaati.

**Hal kiya udaharan 1: ek stress run jo asli bug dhoondhta hai.** Task hai ek non-empty stretch `a[l..r]` ka sabse bada sum. Tez solution Kadane ka idea hai, par wo `best = 0` se shuru hota hai. Neeche ka program seed 2026 ke saath, n 1 se 6 aur values -9 se 9 par loop chalata hai. Wo test 2 par rukta hai: n = 1 aur a = -6. Brute -6 kehta hai, tez solution 0, kyunki stretch me kam se kam 1 value honi chahiye aur yahan 0 kisi stretch ka sum nahi hai. Theek kiya version `best` ko `a[0]` se shuru karta hai aur `cur = max(x, cur + x)` leta hai; same seed ke saath wo saare 1000 tests pass karta hai.
