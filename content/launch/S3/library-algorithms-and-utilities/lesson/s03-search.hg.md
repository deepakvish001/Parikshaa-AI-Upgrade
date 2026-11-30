Sorted range par 4 C++ functions "x kahan hai?" ka jawab dete hain. Har ek range ko baar-baar aadha karta hai, to har ek O(log n) ka hai:

| Function | Kya lautata hai | [2 4 4 4 7 9] aur x = 4 ke liye |
|---|---|---|
| `lower_bound(b, e, x)` | pehle element ≥ x ka iterator | index 1 |
| `upper_bound(b, e, x)` | pehle element > x ka iterator | index 4 |
| `binary_search(b, e, x)` | `bool`: kya x hai? | true |
| `equal_range(b, e, x)` | pair (lower, upper) | [1, 4) |

Pehle x ka index `lower_bound(...) - v.begin()` hai. **x ki ginti** upper − lower hai: 4 − 1 = 3. x na ho to 2 barabar bounds milte hain, us jagah par jahan x jaata, to ginti 0 hai. x sabse bada ho to dono `end` lautate hain, index n: `*it` se pehle `it != v.end()` check karo.

Java ke `Arrays.binarySearch(a, x)` aur `Collections.binarySearch(list, x)` 1 `int` lautate hain, 2 surprises ke saath:

- Duplicates me x ka **koi bhi** index milta hai. [2 4 4 4 7 9] par ye 2 deta hai, pehla 4 nahi.
- x na ho to −(insertion point) − 1 milta hai, kyunki −0 asli index 0 jaisa dikhta. r ko `-r - 1` se decode karo: x = 5 ke liye −5 ka matlab insertion point 4.

To pehle x ya ginti ke liye lower bound khud likho: agar `a[mid] < x` to `lo = mid + 1`, warna `hi = mid`, jab tak lo == hi na ho. `<` ki jagah `<=` likho to ye upper bound ban jaata hai.

**Hal kiya udaharan 1: [2 4 4 4 7 9] me khoj.** Program x ki 3 values ke liye dono bounds aur ginti print karta hai, phir 3 missing values ka Java result decode karta hai.

> **Note:** Range usi order se sorted honi chahiye jisse aap khoj rahe ho, warna jawab chupchaap galat hoga. `set` ya `map` par member `s.lower_bound(x)` bulao: free `lower_bound` tree ke andar jump nahi kar sakta, to wo O(n) kadam chalta hai.
