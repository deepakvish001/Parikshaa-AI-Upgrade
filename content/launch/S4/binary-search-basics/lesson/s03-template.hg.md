Ye wo template hai jo ye course har jagah use karta hai. Ise akshar-akshar yaad karo. Ye sorted array me x dhoondhta hai aur x ka ek index lautata hai, ya -1 agar x wahan nahi hai.

```cpp
int search(const vector<int>& a, int x) {
    int lo = 0, hi = (int)a.size() - 1;   // the range still to check: [lo, hi]
    while (lo <= hi) {                    // the range is not empty
        int mid = lo + (hi - lo) / 2;     // the middle, safe from overflow
        if (a[mid] == x) return mid;      // found
        if (a[mid] < x) lo = mid + 1;     // x can only be right of mid
        else hi = mid - 1;                // x can only be left of mid
    }
    return -1;                            // the range is empty: x is not there
}
```

```java
static int search(int[] a, int x) {
    int lo = 0, hi = a.length - 1;        // the range still to check: [lo, hi]
    while (lo <= hi) {                    // the range is not empty
        int mid = lo + (hi - lo) / 2;     // the middle, safe from overflow
        if (a[mid] == x) return mid;      // found
        if (a[mid] < x) lo = mid + 1;     // x can only be right of mid
        else hi = mid - 1;                // x can only be left of mid
    }
    return -1;                            // the range is empty: x is not there
}
```

5 pakke chunaav ise chalate hain. Range **closed** hai: `lo` aur `hi` dono candidates hain. Loop **`lo <= hi` tak** chalta hai, to 1 cell wali range bhi check hoti hai. Beech **`lo + (hi - lo) / 2`** hai. Compare **3-way** hai: barabar, chhota, bada. Dono moves **`mid` ko chhodte hain**: `lo = mid + 1` ya `hi = mid - 1`.

**Invariant.** Loop ke har round se pehle ye vaakya sach hai: *agar x array me hai, to uska index `lo` aur `hi` ke beech hai*. Shuru me ye sach hai, kyunki range poora array hai. Har move ise sach rakhta hai, kyunki hum sirf wo cells chhodte hain jo x se chhoti hain (`lo` ke baayen) ya x se badi hain (`hi` ke daayen). Har round range ko kam se kam 1 chhota karta hai, kyunki `mid` khud chhoot jaata hai, to loop khatam hota hai. Jab ye khatam hota hai, `lo = hi + 1` aur range khaali hai. Invariant se, x array me nahi hai, to -1 sahi hai.

**Ek bonus.** Jab x gayab hai, `lo` un values ki ginti par rukta hai jo x se chhoti hain. Yahi wo index hai jahan x daalne se array sorted rehta hai. `lo` ke baayen har value x se chhoti hai, aur `hi` ke daayen har value x se badi.

**Hal kiya udaharan 1** template chalata hai, probes ginne wali 1 extra line ke saath, Nagpur junction ke 12 train numbers par aur 1000000 ticket numbers `5 · i + 3` par. Train 12289 theek beech me baithi hai aur 1 probe leti hai. Baaki har train ko zyada se zyada 4 probes chahiye, aur gayab number ko bhi 4. 1000000 tickets par kisi search ko 20 se zyada probes nahi chahiye. Baayen se scan ko aakhri ticket ke liye 1000000 reads chahiye. Wo sirf tab jeetta hai jab x bilkul shuru me ho: ticket 3 scan ke liye 1 read hai aur hamare liye 19 probes.
