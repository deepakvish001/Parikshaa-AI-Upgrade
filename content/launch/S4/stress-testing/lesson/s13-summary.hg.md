- **Samples samjhaate hain, hidden tests todte hain.** Jab samples pass hon aur verdict WA ho, to hidden test aksar chhota hota hai: n = 1, repeats, negatives, tie, kinaare par jawab.
- **3 files:** ek brute jo saaf-saaf sahi ho, tumhara tez solution bina badlaav, aur ek generator jo seed se 1 chhota valid input banaye.
- **Seeds:** C++ `mt19937 rng(seed)` ke saath `uniform_int_distribution<int>(lo, hi)` (dono kinaare shaamil); `rand()` nahi, jiska `RAND_MAX` 32767 ho sakta hai. Java `new Random(seed)` ke saath `lo + nextInt(hi - lo + 1)`.
- **Compare loop:** shell loop jisme loop number seed ho aur `cmp -s`, pehle mismatch par rukta hua; ya 1 file ke andar loop, C++ me `#ifdef LOCAL` ke neeche aur Java me `java Main stress` ke peeche.
- **Chhota karo:** pehle chhoti ranges, phir n = 1, 2, 3, ... jab tak fail na ho; ya 1 failing test se numbers hatao jab tak wo fail hota rahe.
- **Failing test padho:** haath se sahi jawab, tez jawab, pehla kadam jahan state galat hoti hai; fix ke baad same seed, phir naye seeds.
- **Invalid input par mismatch** generator ka bug hai.
- **Mismatch na milna proof nahi hai.** Chhote random tests overflow, dheemapan aur kam dikhne wale patterns chook jaate hain; limits par 1 test aur idea ke sahi hone ka kaaran jodo.
- **Studio ka stress mode planned hai, bana nahi.** Aaj local tareeka hi tareeka hai.

Neeche ka revision card yahi baatein chhote roop me rakhta hai. Is chapter ke 10 problems se pehle ise dobara dekho: har ek me lubhaane wala tez idea samples pass karta hai, aur tumhara stress test hi use pakadne ka tareeka hai.
