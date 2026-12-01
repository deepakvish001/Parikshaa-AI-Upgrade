Ek sorted array lo aur uska pehla hissa end par le jao: `3 10 19 25 38 54 61 67 72 80 88` ban jaata hai `61 67 72 80 88 3 10 19 25 38 54`. Ye ek **rotated sorted array** hai. Ye 2 sorted runs hain, aur doosre run ki har value pehle run ki har value se chhoti hai. Jahan doosra run shuru hota hai wo **turn** hai: yahan index 5, value 3, sabse chhoti value.

Array sorted nahi hai, to plain template fail ho sakta hai. Usse 67 dhoondho: mid = 5, a[5] = 3 67 se chhota hai, to wo daayen jaata hai, aur index 1 wala 67 kho jaata hai.

**Mukhya baat.** Rotated array ko kisi bhi mid par kaato. 2 halves, `[lo, mid]` ya `[mid, hi]`, me se kam se kam 1 sorted hai, kyunki turn inme se sirf 1 me baith sakta hai. Sorted half ke liye uske ends se 2 compares batate hain ki x andar ho sakta hai ya nahi. To ek-pass search, ab bhi closed template me, ye hai:

```cpp
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[lo] <= a[mid]) {                        // the left half [lo, mid] is sorted
        if (a[lo] <= x && x < a[mid]) hi = mid - 1;
        else lo = mid + 1;
    } else {                                      // the right half [mid, hi] is sorted
        if (a[mid] < x && x <= a[hi]) lo = mid + 1;
        else hi = mid - 1;
    }
}
return -1;
```

```java
while (lo <= hi) {
    int mid = lo + (hi - lo) / 2;
    if (a[mid] == x) return mid;
    if (a[lo] <= a[mid]) {                        // the left half [lo, mid] is sorted
        if (a[lo] <= x && x < a[mid]) hi = mid - 1;
        else lo = mid + 1;
    } else {                                      // the right half [mid, hi] is sorted
        if (a[mid] < x && x <= a[hi]) lo = mid + 1;
        else hi = mid - 1;
    }
}
return -1;
```

Kaise pata chale kaunsa half sorted hai? Agar `a[lo] <= a[mid]`, to left half ke andar koi turn nahi, to wo sorted hai. Warna turn left half me hai, aur right half sorted hai. `<=` use karo, `<` nahi: jab `lo == mid` ho, 1 ya 2 cells ki range me, to left half akeli cell `a[lo]` hai, aur use sorted ginna zaroori hai.

**Doosra tareeka: pehle turn dhoondho.** Turn ek first true hai: pehla index jahan `a[i] <= a[n - 1]`. Pehle run ki har value array ki aakhri value se badi hai, aur doosre run ki har value zyada se zyada aakhri value hai, to jawab F…F T…T hain. Agar array ghooma hi nahi, to turn 0 hai. Uske baad x doosre run me tabhi ho sakta hai jab `x <= a[n - 1]`, warna sirf pehle run me, aur us run par plain template kaam poora karta hai. Isme 2 searches lagte hain, par ye sirf un tools ko use karta hai jin par tumhe bharosa hai, aur turn saari queries ke liye ek baar milta hai.

**Hal kiya udaharan 2** dono tareeke us printer ke gate-pass numbers par chalata hai jo apne roll ke beech se shuru hua. Ye turn index 5, value 3 par dhoondhta hai, aur 7 numbers dono tareekon se search karta hai. Ye 2 tareeke har number par sahmat hain, aur ek-pass search 11 values par kabhi 4 se zyada probes nahi leta. Uski aakhri 3 lines agle section ki hain.
