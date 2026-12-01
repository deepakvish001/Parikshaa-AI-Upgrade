Contest me tum aksar library hi call karoge. Ye calls tum S3 me mil chuke ho; yahan dekho ki template ki bhasha me inka matlab kya hai.

| call | kya lautata hai | `35 38 42 42 42 57 61 61 78` par, x = 42 |
|---|---|---|
| C++ `lower_bound(b, e, x)` | pehli value ≥ x ka iterator | `- m.begin()` se 2 |
| C++ `upper_bound(b, e, x)` | pehli value > x ka iterator | `- m.begin()` se 5 |
| C++ `binary_search(b, e, x)` | `bool`: kya x hai? | `true` |
| Java `Arrays.binarySearch(a, x)` | x ka **koi bhi** index, ya −(insertion point) − 1 | 4 |

**C++ iterators lautata hai.** Index ke liye `a.begin()` ghatao. Agar koi value ≥ x nahi hai, to `lower_bound` `a.end()` lautata hai, yaani index n; `it != a.end()` check karne se pehle kabhi `*it` mat padho. x ki ginti `upper - lower` hai: 42 ke liye 5 − 2 = 3 aur kisi bhi gayab value ke liye 0.

**Java 1 `int` lautata hai, 2 surprises ke saath.** Duplicates par wo wahi copy lautata hai jis par search pehle pahunchta hai. **Hal kiye udaharan 3** me 42 ke liye ye index 4 hai, aakhri copy, pehli nahi. Jab x gayab ho to −(insertion point) − 1 lautata hai. x = 50 ke liye insertion point 5 hai, to ye -6 lautata hai. Extra − 1 isliye hai kyunki −0 bhi 0 hai: iske bina "gayab, index 0 par jaata" bilkul "index 0 par mila" jaisa dikhta. `-r - 1` se decode karo.

Ek baat jo ise yaad rakhna aasaan banati hai. **`Arrays.binarySearch` hamara template hi hai.** Wo wahi closed range, wahi `lo <= hi` loop aur wahi 3-way compare use karta hai. Jab x gayab ho to wo −(`lo` + 1) lautata hai, aur `lo` theek wahi insertion point hai jo hum template section me mile. Hal kiya udaharan 3 ise C++ me `javaStyle` naam se dobara banata hai, aur 2 programs same numbers print karte hain.

**Apna `lowerBound` likhna.** Java me `lower_bound` nahi hai, aur duplicates par aksar tumhe pehli copy chahiye. Template wala loop rakho, par match milne par ruko mat. Use ab tak ka best jawab maan kar yaad rakho, aur baayen dekhte raho:

```cpp
int lowerBound(const vector<int>& a, int x) {     // first index with a[i] >= x, or n
    int lo = 0, hi = (int)a.size() - 1, ans = (int)a.size();
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}
```

```java
static int lowerBound(int[] a, int x) {           // first index with a[i] >= x, or n
    int lo = 0, hi = a.length - 1, ans = a.length;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] >= x) { ans = mid; hi = mid - 1; }
        else lo = mid + 1;
    }
    return ans;
}
```

`upperBound` bhi yahi hai, `a[mid] > x` ke saath. Hal kiya udaharan 3 dono ko C++ library se, aur Java me ek saade scan se, jaanchta hai. Agla chapter, `binary-search-boundaries`, isi idea par pehli aur aakhri occurrence gehraai se banata hai.
