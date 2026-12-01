Zyaadatar binary search bugs sample pass karte hain aur hidden test par fail hote hain. Har baar inhe check karo.

1. **Unsorted data par search.** Binary search kabhi shikayat nahi karta; bas galat jawab deta hai. Pehle sort karo, ya saabit karo ki haan/na test sirf ek baar palatta hai.
2. **`int` me `(lo + hi) / 2`.** Zyaadatar array indices par theek, par jaise hi `lo` aur `hi` bade numbers hon, toot jaata hai. Hamesha `lo + (hi - lo) / 2` likho.
3. **2 forms milana.** `while (lo <= hi)` ke saath `hi = n` `a[n]` padhta hai, end se 1 aage. `while (lo < hi)` ke saath `hi = n - 1` aakhri candidate chhod deta hai. Hamari closed range ke saath `lo = mid` ya `hi = mid` hamesha ghoom sakta hai. Closed form chuno aur saare 5 chunaav saath rakho.
4. **"x mil gaya, to pehla x mila."** Template koi bhi copy lautata hai. `42 42 42` par wo beech wali lauta sakta hai. Pehli ya aakhri copy ke liye `lowerBound` use karo, ya agle chapter ka intezaar karo.
5. **Khaali jawab bhoolna.** `lower_bound` `end()` lauta sakta hai, yaani index n. `Arrays.binarySearch` negative number lauta sakta hai. Result ko index ki tarah use karne se pehle check karo.
6. **Java ka result galat decode karna.** −(insertion point) − 1 `-r - 1` me decode hota hai, `-r` me nahi. r = -1 ke liye insertion point 0 hai, 1 nahi.
7. **C++ me `a.size() - 1`** khaali vector par, jaisa C++ aur Java wala section dikhata hai.
8. **Galat order se compare.** Descending array ko `a[mid] < x` se search karo to har baar galat taraf jaata hai. Move likhne se pehle likh lo ki badi values kis taraf hain.

**Galat-fehmi: "binary search sirf value dhoondhne ke liye hai".** Ye "x kahan jaayega?", "x se kitni values neeche hain?" aur, aage chal kar, "sabse chhoti value kaunsi jo chalti hai?" ka jawab bhi deta hai. Aadha karna wahi hai; sirf sawaal badalta hai.

**Galat-fehmi: "O(log n) hamesha tez hai".** Unsorted data par 1 search ke liye pehle sort karna O(n log n) hai, jo O(n) ke 1 scan se zyada hai. Binary search tab faayda deta hai jab tum **ek baar sort karo aur kai baar search karo**.

**Galat-fehmi: "har probe ke 2 compares ise dheema banate hain".** 3-way compare register me pehle se baithi 1 value par 2 comparisons hai. Fikr ki cheez ye nahi; probes ki ginti hai.
