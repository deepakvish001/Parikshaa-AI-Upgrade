Ye jaal dono modules ke har chapter me waapas aate hain. Neeche ka program har bhasha me unme se 3 ka safe roop dikhaata hai.

**C++:**

- **`unordered_map` par attack ho sakta hai.** Integer ke liye uska default hash khud wahi integer hai. Test aisi keys rakh sakta hai jo sab 1 bucket me girein, aur har lookup O(n) ho jaata hai: 10^5 inserts lagbhag 10^10 kadam ban jaate hain. Run time par chune gaye seed wala hash lo, jaise splitmix64 (neeche `SafeHash`), ya `map` lo, ya sort karke scan karo.
- **`lower_bound` iterator deta hai, index nahi.** Index `it - v.begin()` hai. Agar koi value kaafi badi nahi, to `it` `v.end()` hai, aur `*it` padhna undefined behaviour hai. Pehle `it == v.end()` jaancho. `upper_bound` x se bada pehla value deta hai, to x ki aakhri copy usse 1 pehle hai.
- **`mid` overflow ho sakta hai.** `int` me `lo = 2000000000` aur `hi = 2100000000` ke saath `lo + hi` 4100000000 hai, 2147483647 se zyada. Hamesha `mid = lo + (hi - lo) / 2` likho, aur jab jawab ki range 2^31 paar kare to `long long` lo.
- **`cnt[x]` insert karta hai.** `[]` se gayab key padhna use count 0 ke saath jod deta hai. Map badle bina poochhne ke liye `find` ya `count` lo.

**Java:**

- **`HashMap<Integer, Integer>` box karta hai.** Har key aur count ek object hai, to ye array se kai guna dheema hai aur kahin zyada memory leta hai. n 2·10^5 tak ho to theek hai; 10^5 tak ki values ke saath counts ka `int[]` behtar hai. 2 `Integer` values ko `equals` se compare karo, `==` se kabhi nahi, jo 127 ke upar fail hota hai.
- **Duplicates par `Arrays.binarySearch` unme se koi bhi ek deta hai.** `{10, 20, 20, 20, 30}` aur 20 ke liye wo 1, 2 ya 3 de sakta hai, aur gayab value ke liye negative number deta hai. Pehli ya aakhri copy ke liye template khud likho.
- **`Arrays.sort(int[])` ko dheema banaya ja sakta hai.** Ye quicksort hai, aur ek planted kram ise O(n²) bana deta hai. Pehle array shuffle karo, ya objects (`Integer[]` ya `List`) sort karo, jo merge sort use karte hain jo hamesha O(n log n) hai.
- **`int` overflow chupchaap hota hai.** `lo + hi` bina kisi error ke negative number ban jaata hai. Wahi safe `mid` yahan bhi lagta hai.

> **Note:** Agar tum library search kabhi call na karo aur hamesha template likho, to binary search ke saare 4 jaal chale jaate hain: closed `lo..hi`, `while (lo <= hi)`, `mid = lo + (hi - lo) / 2`, aur ek answer variable.
