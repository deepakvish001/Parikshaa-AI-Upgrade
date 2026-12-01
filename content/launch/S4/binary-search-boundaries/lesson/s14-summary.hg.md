- **First true**: `ans = hi + 1`; agar `ok(mid)` to `ans = mid; hi = mid - 1`, warna `lo = mid + 1`. **Last true**: `ans = lo - 1`; agar `ok(mid)` to `ans = mid; lo = mid + 1`, warna `hi = mid - 1`. Wahi closed template, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`.
- Predicate monotone hona chahiye: first true ke liye F…F T…T, last true ke liye T…T F…F. Last false = first true − 1.
- **x ki pehli aur aakhri copy**: `a[i] >= x` ka first true aur `a[i] <= x` ka last true. Ginti = `last - first + 1`, jo x gayab hone par apne aap 0 hai.
- **Rotated, bina repeats**: agar `a[lo] <= a[mid]` to left half sorted hai, warna right half. Turn `a[i] <= a[n - 1]` ka first true hai.
- **Repeats ke saath rotated**: jab `a[lo] == a[mid] == a[hi]`, dono ends chhodo. Worst case O(n), aur isse behtar kuch nahi; bahut queries ke liye turn ek baar scan se dhoondho.
- **Peak**: `[0, n - 2]` par `a[i] > a[i + 1]` ka first true, default n − 1. Ye bitonic array ka maximum aur bina barabar padosiyon wale kisi bhi array ka koi peak dhoondhta hai.
- **Partition**: A se i aur B se j = k − i lo, jahan i `[max(0, k - m), min(k, n)]` me hai. `B[j - 1] <= A[i]` ka first true; k-th sabse chhoti value `max(A[i - 1], B[j - 1])` hai.
- **C++**: `lower_bound`, `upper_bound`, `equal_range`, aur `partition_point`, jise true hissa pehle chahiye. **Java**: `firstTrue` aur `lastTrue` khud likho; 10^18 tak ki ranges ke liye `long`.

Neeche ka revision card yahi baatein 1 jagah rakhta hai. Practice problems se pehle use padho. Phir hands-on task try karo: usme ek peak, ek first true aur ek last true chahiye, sab 1 program me.
