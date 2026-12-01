Hash table **buckets** ka ek array hai. Key rakhne ke liye wo `hash(key)` nikaalta hai, bucket `hash(key) % B` leta hai (B buckets ki ginti hai), aur key ko us bucket ki list me daal deta hai. Lookup usi bucket me jaata hai aur key ko list ki har key se compare karta hai. Jab keys faili hui hon, har list me 1 ya 2 keys hoti hain, aur lookup O(1) hai. Jab n keys 1 bucket share karein, har lookup n keys par chalta hai, aur n operations O(n²) ke ho jaate hain.

To worst case 2 cheezon par tika hai: hash function aur B. g++ (libstdc++) me dono ka andaaza lagana aasaan hai:

- `std::hash<long long>` **number khud** return karta hai. To key k ka bucket bas `k % B` hai.
- B ek **fixed list ka prime** hai. Map badhta hai to agle prime par kood jaata hai. Is machine par (g++ 13.3, `-O2`), keys 1-1 karke daalne par ye bucket counts mile: 13, 29, 59, 127, 257, 541, 1109, 2357, 5087, 10273, 20753, 42043, 85229, 172933, 351061. 85230th key se 172933 keys tak B 172933 hai.

Ab aisi keys lo jo sab 172933 ke multiples hain: 172933, 2 · 172933, 3 · 172933, aur aage. Jab tak B chhota hai, wo fail jaati hain. Jab 85230th key aati hai, map B = 172933 par rehash hota hai, aur har key k ke liye `k % 172933 = 0`. Sab bucket 0 me girti hain. Uske baad har insert aur har lookup wahan pehle se padi har key se compare karta hai.

**Hal kiya udaharan 1** ise naapta hai. Ye 172933 ke 85500 multiples ek plain `unordered_map` me daalta hai, phir 1000 aisi keys dhoondhta hai jo missing hain par usi bucket me girti hain. Yahi kaam splitmix64 hash (agla section) ke saath karta hai. Chhapi lines aise facts hain jo har run me same rehte hain: B, sabse bhari bucket ka size, aur key compares ki ginti. Times error stream par jaate hain, kyunki wo badalte hain. Yahan wo plain map ke liye lagbhag 420 ms aur splitmix64 ke liye lagbhag 8 ms the. Plain map me aisi 10^5 keys daalne me akele lagbhag 5 seconds lage: rehash ke baad lagbhag 14770 inserts me se har ek lagbhag 90000 keys se compare karta hai, lagbhag 1.3 · 10^9 compares.

Java program C++ map ke andar nahi jhaank sakta, to wo wahi bucket math, `k % 172933`, dobara karta hai aur wahi facts print karta hai. Phir wo usi keys par apna `HashMap<Long, Integer>` time karta hai: yahan lagbhag 22 ms. Section 4 batata hai ki Java ka map is jaal me kyun nahi girta.

> **Note:** Ye libstdc++, yaani g++ ke peeche wali library, ke facts hain, is machine par naape gaye. Doosra compiler, library version ya judge doosre primes use kar sakta hai. Idea wahi rehta hai: jo hash key khud ho, aur jiska bucket count koi bhi dekh sake, us par hamla ho sakta hai.
