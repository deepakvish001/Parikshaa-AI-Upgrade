Dono modules ek page par. Har line ek chapter hai: auzaar kya karta hai aur uska kharcha kya hai.

| Chapter | Auzaar 1 line me | Kharcha |
|---|---|---|
| Hashing patterns | map se gino; pair ke liye ab tak dekhi values me partner (`X - a`) dhoondho | O(n) average |
| Prefix sum with a hash map | stretch `l..r` ka sum T hai jab `pre[r + 1] - T` pehle dikh chuka ho; gino ya pehla index rakho | O(n) average |
| Hash set tricks | "kya maine ise dekha hai?" O(1) me; runs ke liye sirf wahan shuru karo jahan `x - 1` nahi hai | O(n) average |
| String interview patterns | signature (sorted letters ya 26 counts) anagrams ko group karta hai; mirrors ke liye 2 pointers | O(n · L) |
| Elementary sorts | bubble, selection aur insertion: O(n²), swaps ya shifts ginne me kaam ke | O(n²) |
| Counting sort and sort thinking | chhoti values: unhe gino; warna pehle sort, phir ek scan pairs, gaps aur groups dhoondh leta hai | O(n + V) ya O(n log n) |
| Binary search basics | sorted data: har kadam range aadhi karo | O(log n) |
| Binary search boundaries | first true ya last true, answer variable ke saath | O(log n) |
| Greedy basics | sort karo, phir abhi ka sabse accha choice lo; exchange se saabit karo | O(n log n) |
| Binary search on the answer | "sabse chhota x jo chal jaaye": monotone check `ok(x)`, aksar ek greedy | O(log(range) · check) |

Sabke neeche do idea baithe hain.

1. **Ek baar kharcha karo, phir tez jawab do.** Hash map ek baar bharta hai aur "x kitni baar?" ka jawab O(1) me deta hai. Sort ek baar O(n log n) me hota hai, aur phir har range sawaal 2 binary searches hai.
2. **Sawaal ko haan ya na banao.** Binary search ko F F F T T T jaisi jawabon ki row chahiye. Array par row `t[i] >= x` hai. Jawab par wo `ok(x)` hai.

Ye raha ek hi template. Is dohraao ki har binary search, aur saare 12 problems, isi ko use karte hain:

```cpp
// smallest i in [lo, hi] with ok(i) true, or none if ans stays at its start value
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

```java
// smallest i in [lo, hi] with ok(i) true, or none if ans stays at its start value
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

Last true ke liye chaalein badlo: true `mid` par `ans = mid; lo = mid + 1` likho, aur `ans = lo - 1` se shuru karo. Jab range 2^31 paar kare, to `long long` ya `long` lo.
