Template chhota hai, to har character maayne rakhta hai. Ye rahe wo 2 bugs jinhe 5 pakke chunaav rokte hain.

**Bug 1: mid me overflow.** Kitaab wala beech `(lo + hi) / 2` hai. `int` me, division se pehle hi `lo + hi` 2^31 − 1 = 2147483647 paar kar sakta hai. Array indices ke saath iske liye 10^9 se zyada cells ka array chahiye, jo kam hota hai. Par yahi search sirf indices par nahi, numbers par bhi chalta hai, aur wahan `lo = 1500000000` aur `hi = 2000000000` aam baat hai. Unka jod, 3500000000, fit nahi hota. Java me jod ghoom kar negative number ban jaata hai, aur "beech" -397483648 nikalta hai. C++ me signed overflow **undefined behaviour** hai: program kuch bhi print kar sakta hai ya crash ho sakta hai.

`lo + (hi - lo) / 2` kabhi bada jod nahi banata. `hi - lo` zyada se zyada range ka size hai, to wo fit hota hai, aur uska aadha `lo` me jodne par value `lo` aur `hi` ke beech rehti hai. Jab dono non-negative hon, to ye `(lo + hi) / 2` wali hi value deta hai. Java me tum `(lo + hi) >>> 1` bhi dekhoge, jo ghoome hue jod ko unsigned maanta hai. Wo sahi hai, par sirf Java me aur sirf non-negative bounds ke liye chalta hai, to hum dono languages ke liye 1 hi form rakhte hain.

**Bug 2: infinite loop.** Ye us move se aata hai jo range chhoti nahi karta. `a[i] >= x` wala pehla index dhoondhne ki is koshish ko dekho:

```cpp
int lo = 0, hi = (int)a.size();
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid;     // BUG: should be lo = mid + 1
    else hi = mid;
}
```

```java
int lo = 0, hi = a.length;
while (lo < hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] < x) lo = mid;     // BUG: should be lo = mid + 1
    else hi = mid;
}
```

Jab `hi = lo + 1` hota hai, beech neeche round hokar `lo` ban jaata hai. Agar `a[lo] < x`, to move `lo = mid` karta hai, jo phir se `lo` hi hai. Kuch nahi badalta, aur loop hamesha ghoomta rehta hai. **Hal kiye udaharan 2** me, `4 9 15 23 30` par x = 23 ke saath, range step 3 se `lo 2 hi 3` par atak jaati hai; program ise 6 steps ke baad ek guard se rokta hai.

Hamara template ye nahi kar sakta, kyunki dono moves `mid` ko chhodte hain: har round kam se kam 1 cell kam karta hai. Jo bhi binary search tum likho, uska test: **2 cells ki range lo aur check karo ki har branch use chhota karti hai.**

**Bug 3: galat loop condition.** Hamare moves ke saath `while (lo < hi)` tab ruk jaata hai jab 1 cell bachti hai, use check kiye bina. Hal kiya udaharan 2 aakhri value 30 dhoondhta hai: loop `lo 4 hi 4` par khatam hota hai aur -1 lautata hai, jabki `a[4]` 30 hai. `lo <= hi` ke saath ye 4 lautata hai.

> **Note:** Ek doosra aam form bhi hai, **half-open** range `[lo, hi)` ke saath: `hi = n`, `while (lo < hi)`, aur `hi = mid - 1` ki jagah `hi = mid`. Wo bhi sahi hai, aur library wahi use karti hai. 2 forms ko milana hi bugs 2 aur 3 ki jad hai. Ye course har jagah closed form `[lo, hi]` likhta hai.
