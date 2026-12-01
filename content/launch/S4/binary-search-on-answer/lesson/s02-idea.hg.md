Scooter lo. Charging points km `0 40 70 125 160 210 250 300` par hain. Battery full charge par tumhe R km le jaati hai, aur tum zyada se zyada k = 2 baar charge karne ruk sakte ho. **Wo sabse chhota R kya hai jo tumhe km 300 tak pahuncha de?**

Ise haan/nahi wale sawaal me badlo: **ok(R) = "kya range R aur zyada se zyada 2 stops se hum km 300 tak pahunch sakte hain?"** Phir R ki kuch values ke liye poochho:

| R | 55 | 100 | 122 | 124 | 125 | 126 | 200 | 300 |
|---|---|---|---|---|---|---|---|---|
| ok(R) | F | F | F | F | T | T | T | T |

Row F...F T...T hai, aur jo jawab hume chahiye, 125, wo **first true** hai. Poora idea yahi hai. Array gayab hai: "indexes" possible jawab hain, aur `ok` tab compute hota hai jab chahiye, kabhi store nahi hota.

Recipe ke 4 kadam hain:

1. **Decision sawaal likho.** "sabse chhota x" ke liye poochho "kya x chalta hai?". "sabse bada x" ke liye wahi sawaal T...T F...F deta hai, aur tumhe last true chahiye.
2. **Dikhao ki ye monotonic hai** (agla section).
3. **`ok(x)` tez likho**, aksar O(n) me ek greedy pass ki tarah.
4. **`lo` aur `hi` chuno** taaki jawab pakka andar ho, aur template chalao.

"sabse chhota x" ke liye kadam 4 ye hai. Ye pichhle chapter ka template hai, `long long` ke saath kyunki jawab bade ho sakte hain:

```cpp
// smallest x in [lo, hi] with ok(x) true, or hi + 1 if there is none
long long ans = hi + 1;
while (lo <= hi) {
    long long mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

```java
// smallest x in [lo, hi] with ok(x) true, or hi + 1 if there is none
long ans = hi + 1;
while (lo <= hi) {
    long mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, try smaller
    else lo = mid + 1;                          // mid fails: the answer is bigger
}
```

"sabse bada x" ke liye moves badal do: true mid par `ans = mid; lo = mid + 1` likho, aur `ans = lo - 1` se shuru karo. Aur kuch nahi badalta. Is chapter ke 23 problems sirf yahi 2 forms use karte hain.
