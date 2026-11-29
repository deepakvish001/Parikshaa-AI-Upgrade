**"2 loops matlab O(n²)."** Sirf tab jab ek doosre ke **andar** ho. Ek ke baad ek 2 loops O(n) + O(n) = O(n) hain. Guna karne se pehle dekho ki loops nested hain ya nahi.

**"Loop ke andar loop hamesha O(n²) hai."** Hamesha nahi. Agar andar ka loop fixed size ka hai, to kul O(n) hai. Agar andar ka loop double ya aadha hota hai, to O(n log n). Agar wo i ke multiples par chalta hai, to bhi O(n log n). Gino ki andar ka loop sach me kya karta hai.

**"Chhote constant wala O(n²), O(n log n) ko hara deta hai."** Chhote n par shayad. n = 10^5 par n² hai 10^10 aur n log n lagbhag 1.7 · 10^6. Wahan koi constant factor n² wale solution ko nahi bacha sakta.

**"Loop ke andar 1 hi line hai, to loop O(n) hai."** Sirf tab jab wo line O(1) ho. `s = s + c`, `v.erase(v.begin())`, `list.remove(0)` aur vector ko by value bhejna, har ek akele hi O(n) hai.

**"Big-O mujhe running time seconds me batata hai."** Ye batata hai ki time kaise badhta hai. Seconds ke liye sabse bada n formula me daalo aur lagbhag 10^8 simple steps per second ka budget lo. Ye mota andaaza hai, waada nahi.

**"Recursion memory me free hai."** Har khuli call stack space leti hai. 10^6 calls gehra recursion O(n) space leta hai aur crash ho sakta hai, chahe time theek ho.

**"Input space complexity me gina jaata hai."** Aam taur par nahi. Space complexity wo extra memory hai jo tum input ke upar jodte ho.
