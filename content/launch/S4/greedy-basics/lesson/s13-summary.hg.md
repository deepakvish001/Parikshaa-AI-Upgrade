- **Greedy**: har step par 1 simple rule se wo choice lo jo abhi sabse acchi hai, aur use kabhi wapas mat lo. Aksar ek sort aur 1 pass, O(n log n).
- Ye tab sahi hai jab 2 properties hon: **greedy choice property** (kisi best jawab me pehli greedy choice hai) aur **optimal substructure** (jo bachta hai wo wahi problem hai, chhota).
- **Activity selection**: end se sort karo, `lastEnd` rakho, talk tab lo jab `start >= lastEnd` (ya `>` agar chhoona clash hai). Earliest start, shortest aur fewest clashes teeno galat hain.
- **Exchange argument**: koi bhi best jawab lo, uski pehli alag choice ko greedy ki choice se swap karo, dikhao ki wo allowed aur bura nahi rehta, dohraao. Orders ke liye 2 padosi swap karo: tez job se pehle dheema job theek (slow − fast) zyada leta hai, to shortest first best hai.
- **Counter-examples**: greedy par bharosa karne se pehle use ek chhote input se todne ki koshish karo jo rule ki pasand par nishana lagaye. Phir random chhote inputs par brute force ke khilaaf stress test karo, aur ties ko jaan-boojh kar test karo. Jo test kuch na dhoondhe wo proof nahi.
- **Shapes**: us key se sort karo jo future ko sabse kam nuksaan kare; sort karke pair (minimums ka jod maximum karne ke liye padosi, sabse bada pair chhota rakhne ke liye kinaare, 2 sorted lists order me); sort karke 1 chalti value ke saath sweep.
- **Greedy kab fail hota hai**: coins `1 3 4` (6 = 3 + 3, 4 + 1 + 1 nahi), poore items wala knapsack. Rule ko patch mat karo; wo DP hai, stage S7 me.
- **C++**: `vector<array<int, 2>>`, strict comparator `a[1] < b[1]`, order maayne rakhe to `stable_sort` ya poora tie-break. **Java**: `int[][]` par `Arrays.sort(v, (x, y) -> Integer.compare(x[1], y[1]))` ek stable object sort hai. Dono me 64-bit jod.

Neeche ka revision card yahi baatein 1 jagah rakhta hai. Phir hands-on task try karo: ek sort, kinaaron se pairing, aur ek 64-bit jawab.
