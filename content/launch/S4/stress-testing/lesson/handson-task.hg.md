Tumhare dost ke tez solution ne "aise pairs i < j gino jinme `a[i] + a[j] == k`" ke T tests me se har ek ka jawab print kiya. Tumhe us par bharosa nahi. Compare loop bano: brute likho, har jawab jaancho, aur report do.

**Agar har claimed jawab sahi hai to ALL MATCH print karo. Warna 3 lines print karo: galat jawabon ki ginti, pehla galat jawab, aur sabse chhote n wala galat jawab.**

Input me pehli line par T hai. Phir har test 2 lines leta hai: pehli par n, k aur claimed jawab c, aur doosri par n values. 1 ≤ T ≤ 200, 1 ≤ n ≤ 60, |a[i]| ≤ 2·10^9, |k| ≤ 4·10^9, 0 ≤ c ≤ 1770. Tests 1 se gine jaate hain.

Report ka shape bilkul aisa hai, jahan r tumhare brute ka sahi jawab hai:

```text
mismatches: 2
first: test 1 (n = 3): right 3, claimed 1
smallest: test 3 (n = 2): right 1, claimed 0
```

Agar 2 galat jawabon ka sabse chhota n same ho, to pehle wala test report karo. Pair ko 2 alag positions chahiye: i < j, to koi value apne aap se pair nahi banati.

Tests (`1 1 1`, k = 2, claimed 1), (`1 4 2 3`, k = 5, claimed 2) aur (`5 -5`, k = 0, claimed 0) ke liye report upar ki 3 lines hai: pehle test me 3 pairs hain, 1 nahi, aur teesre me 1 pair hai, 0 nahi. Jab har claim sahi ho, to akeli line `ALL MATCH` hai.

Is lesson ke ideas use karo. Brute 2 saade loops hain, statement se likhe hue. Sum `a[i] + a[j]` aur k ko 64 bits me rakho: 2·10^9 ki 2 values ka jod 2^31 - 1 se zyaada hai, aur k khud `int` me nahi aata. Starter input padhta hai; brute aur report bharo. C++ aur Java version hain, same tests ke saath.
