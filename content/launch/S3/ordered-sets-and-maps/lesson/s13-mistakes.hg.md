**"`ms.erase(x)` 1 copy hataata hai."** Ye har copy hataata hai. `find` `end()` nahi hai, ye check karke `ms.erase(ms.find(x))` use karo.

**"`std::lower_bound` har sorted range par O(log n) hai."** Sirf random-access iterators ke saath, jaise `vector` me. `set` par ye O(n) hai.

**"`lower_bound(x)` x se ≤ sabse badi value deta hai."** Ye x se ≥ sabse chhoti value deta hai. ≤ x ke liye `upper_bound(x)` se ek baar peeche jao.

**"`floorKey` ka hamesha jawab hota hai."** Sabse chhoti key se neeche ye `null` lautata hai, aur use `int` me daalna exception phenkta hai.

**"Mere comparator wala `TreeSet` mere saare objects rakhta hai."** Agar ye students ko sirf marks se compare kare, to barabar marks wale 2 students 1 key hain, aur 2nd `add` nazarandaaz hota hai. Barabari ko kisi unique field, jaise roll number, se todo. C++ `set` bhi aise hi chalta hai.

**"[a, b] ki keys ginna O(log n) hai."** Ek bound se doosre tak chalna O(log n + k) hai.

**"Ordered map contests ke liye bahut dheema hai."** n = 2 · 10^5 ke liye har call 20 steps se kam leti hai: hash map se sirf ek constant factor dheema.
