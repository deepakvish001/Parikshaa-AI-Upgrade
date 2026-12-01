Ek sorted array lo aur ek haan/na sawaal, "kya `a[i] >= 15`?". Ise har index par poochho aur false ke liye F aur true ke liye T likho:

| i | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| a[i] | 4 | 9 | 9 | 15 | 15 | 22 | 30 | 41 |
| `a[i] >= 15` | F | F | F | T | T | T | T | T |

Jawab pehle saare F hain, phir saare T. Aisa sawaal **monotone** hai: ek baar true hua, to true hi rehta hai. Hume jo jagah chahiye wo **first true** hai, index 3. Usse theek pehle wali cell, index 2, **last false** hai. Ye hamesha padosi hote hain, to 1 search dono deta hai: last false = first true − 1.

Ye raha course template me first true. Ye pichhle chapter ka loop hai, answer variable ke saath:

```cpp
// first index in [lo, hi] where ok(i) is true, or hi + 1 if there is none
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, look left
    else lo = mid + 1;                          // mid fails: the answer is right of it
}
```

```java
// first index in [lo, hi] where ok(i) is true, or hi + 1 if there is none
int ans = hi + 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok.test(mid)) { ans = mid; hi = mid - 1; }   // mid works: keep it, look left
    else lo = mid + 1;                               // mid fails: the answer is right of it
}
```

**Ye sahi kyun hai.** Har round se pehle 2 baatein sach hain. `lo` ke baayen har index false hai. `hi` ke daayen har index true hai, aur `ans = hi + 1`. True mid dono baatein bachata hai: true ke baad sab true hai, to hum daayan hissa chhod kar mid yaad rakh sakte hain. False mid bhi bachata hai: false se pehle sab false hai. Har round mid chhodta hai, to loop khatam hota hai, `lo = hi + 1` ke saath. Tab `lo` ke baayen sab false hai aur `ans = lo` first true hai, ya `hi + 1` agar kuch true nahi tha.

**Last true** uska aaina hai, us sawaal ke liye jo T…T aur phir F…F hai, jaise "kya `a[i] <= 15`?":

```cpp
// last index in [lo, hi] where ok(i) is true, or lo - 1 if there is none
int ans = lo - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok(mid)) { ans = mid; lo = mid + 1; }   // mid works: keep it, look right
    else hi = mid - 1;                          // mid fails: the answer is left of it
}
```

```java
// last index in [lo, hi] where ok(i) is true, or lo - 1 if there is none
int ans = lo - 1;
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (ok.test(mid)) { ans = mid; lo = mid + 1; }   // mid works: keep it, look right
    else hi = mid - 1;                               // mid fails: the answer is left of it
}
```

**Default maayne rakhta hai.** Agar koi index true nahi, to first true `hi + 1` lautata hai (poore array ke liye n): true hissa khaali hai aur end ke baad shuru hota hai. Last true `lo - 1` lautata hai (poore array ke liye -1). `a[ans]` padhne se pehle hamesha default check karo.

> **Note:** Kai kitaabein first true ko `while (lo < hi)` aur `hi = mid` ke saath, bina answer variable ke likhti hain. Wo form theek hai, par wo alag template hai jiske apne traps hain. Ye course sirf `ans` wala closed form use karta hai, to tumhe kabhi 2 ke beech switch nahi karna padta.
