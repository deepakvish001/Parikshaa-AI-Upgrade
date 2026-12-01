**Peak** wo cell hai jise koi padosi nahi harata. Is section me padosi kabhi barabar nahi hote, to peak apne har padosi se strictly ooncha hai; pehli aur aakhri cell ka sirf 1 padosi hai. **Bitonic** array strictly badhta hai aur phir strictly ghat-ta hai, jaise ghat road par oonchai: `120 340 515 790 1020 1385 1210 960 700 455 210`. Iska theek 1 peak hai, iska maximum.

Har index i par, 0 se n − 2 tak, poochho: "kya road yahan neeche jaati hai, kya `a[i] > a[i + 1]`?". Bitonic array par jawab F…F T…T hain, aur first true peak hai. Agar koi true hai hi nahi, to road sirf upar jaati hai, aur peak aakhri cell hai. To peak default n − 1 ke saath ek first true hai:

```cpp
int lo = 0, hi = n - 2, ans = n - 1;          // never going down: the peak is the last cell
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] > a[mid + 1]) { ans = mid; hi = mid - 1; }   // going down at mid
    else lo = mid + 1;                                      // going up at mid
}
```

```java
int lo = 0, hi = n - 2, ans = n - 1;          // never going down: the peak is the last cell
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] > a[mid + 1]) { ans = mid; hi = mid - 1; }   // going down at mid
    else lo = mid + 1;                                      // going up at mid
}
```

Range n − 2 par rukti hai, to `a[mid + 1]` hamesha array ke andar hai. n = 1 par loop chalta hi nahi, aur jawab index 0 hai.

**Koi bhi array, koi bhi peak.** Ab aisi values lo jo kai baar upar-neeche jaati hain, jaise har ghante ke temperatures: `18 21 19 23 26 24 27 31 29 25 28 22`. Inme 4 peaks hain, aur sawaal ab monotone nahi. Phir bhi wahi code chalao: ye phir bhi ek peak lautata hai. Wajah phir ek invariant hai. `lo` sirf us mid ke paar jaata hai jahan values upar jaati hain, to `lo` ke baayen wali cell `a[lo]` se neeche hai. `ans` hamesha `hi + 1` hai, aur ya to `a[ans] > a[ans + 1]` ya `ans = n - 1`. Loop khatam hone par `lo = hi + 1 = ans`, to `a[ans]` apne dono padosiyon se ooncha hai. Ise chadhaai ki tarah socho: tum hamesha kisi top par pahunchte ho, aur har probe batata hai ki upar kis taraf hai.

**Bitonic array me search.** Peak p ek baar dhoondho. Phir `[0, p]` badhta hai aur `[p + 1, n - 1]` ghat-ta hai, aur har hissa ek normal search hai. Girte hisse par compares ulat do: wahan `a[mid] > x` ka matlab hai x aur daayen hai.

**Hal kiya udaharan 3** peak search ghat road par, sirf upar jaati road par, sirf neeche jaati road par, 1 point par aur zigzag temperatures par chalata hai. Ye dekhe gaye mids print karta hai aur har jawab ko uske padosiyon se check karta hai. Ghat road par ye indices 4, 7 aur 5 dekhta hai aur top dhoondhta hai, index 5 par 1385 m. Temperatures par ye index 7 par peak 31 dhoondhta hai, 4 peaks me se 1.
