Makar Sankranti se pehle ki raat, Imran bhai Ahmedabad me apni dukaan ke bahar ek lambi rassi par `n` patangein taangte hain. Har patang laal (`R`), safed (`W`) ya neeli (`B`) hai. Wo chahte hain ki saari laal patangein left end par hon, phir saari safed, phir saari neeli right end par.

Unka bhatija Faiz rassi ko **ek pass** me sort karta hai, waise hi jaise uske computer teacher ne sikhaya. Faiz rassi `s` ki positions (0 se numbered) par teen markers rakhta hai: `lo = 0`, `mid = 0`, `hi = n - 1`, aur ek counter `swaps = 0`. Phir wo ye rules dohraata hai **jab tak `mid <= hi`**:

```text
if s[mid] is R:  if lo != mid: swap s[lo] and s[mid] and do swaps += 1
                 then lo += 1 and mid += 1
if s[mid] is W:  mid += 1
if s[mid] is B:  if mid != hi: swap s[mid] and s[hi] and do swaps += 1
                 then hi -= 1                      (mid does not move)
```

Swap hamesha do **alag** positions ko badalta hai. Jab dono positions ek hi hon (`lo` barabar `mid`, ya `mid` barabar `hi`), Faiz swap nahi karta aur **nahi** ginta, par markers phir bhi chalte hain. Alag positions par ek hi rang ki do patangein phir bhi swap hoti hain aur gini jaati hain. In theek rules ke saath ek hi rassi ke liye ginti hamesha ek hi aati hai.

**Pass ke baad ki rassi aur Faiz ke kiye swaps ki ginti print karo.**

Ek function `flagSort(s)` likho (Python aur C me: `flag_sort`) jo in rules se `s` ko in place sort kare aur swaps ki ginti lautaye. Python me `s` letters ki list hai. C me function `n` bhi leta hai.
