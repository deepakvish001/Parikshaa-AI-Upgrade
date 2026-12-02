**Seed** wo number hai jahan se random generator shuru hota hai. Same seed hamesha same numbers deta hai. Tumhe yahi chahiye: jab seed 37 ek failing test banata hai, tum `gen 37` dobara chala kar wahi test wapas pa sakte ho, bug theek karte waqt jitni baar chaho.

**C++.** Seed ke saath `mt19937` use karo, aur `lo` se `hi` tak ke number ke liye `uniform_int_distribution<int>(lo, hi)`, dono kinaare shaamil:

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

`rand()` kyun nahi? 3 kaaran. Kuch compilers par, Windows wale bhi, `RAND_MAX` sirf 32767 hai, to `rand() % 100000` kabhi 32767 se upar value nahi deta. `rand() % k` chhoti values ko badi values se thoda zyaada baar deta hai. Aur `rand()` ki poore program ke liye 1 chhupi state hai, jo `srand` se set hoti hai, aur galti se reset karna aasaan hai.

**Java.** `new Random(seed)` use karo. `nextInt(bound)` 0 se bound - 1 tak number deta hai, to `lo` se `hi` tak ka number `lo + rng.nextInt(hi - lo + 1)` hai:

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

**Kya same seed har jagah same test dega?** Java me haan: `Random` ke steps language ne tay kiye hain, har JVM par. C++ me `mt19937` ke numbers standard ne tay kiye hain, par `uniform_int_distribution` doosre compiler ki library ke saath unhe alag values me badal sakta hai. To seed tumhari apni machine par test wapas laata hai. Teammate ke saath failing test share karna ho, to input file share karo.

> **Note:** C++ `mt19937` aur Java `Random` same seed se alag numbers banate hain. Is lesson ke runnable examples ko dono languages me same lines print karni hain, isliye wo apna ek chhota generator use karte hain, dono me ek hi tarah likha: 64 bits me `s = s * 6364136223846793005 + 1442695040888963407`, phir upar ke 31 bits. Apne stress tests me `mt19937` ya `Random` use karo.
