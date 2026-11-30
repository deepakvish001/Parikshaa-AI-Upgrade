**"log n bada hai, to O(n log n), O(n) se bahut dheema hai."** Nahi. Memory me aane wale kisi bhi n ke liye log₂ n lagbhag 30 tak hai. n log n solution aam taur par linear wale ka bas 20 se 30 guna kaam hai, aur n = 10^6 par dono theek hain.

**"Loop ke andar loop hamesha n² hai."** Hamesha nahi. Agar andar ka loop multiples par chale (n/i baar), to kul n ln n hai. Agar andar ka loop kuch aadha karta hai, to n log n. Asli kul gino, sirf loops mat gino.

**"`long long x = 1 << 40;` theek hai kyunki x 64-bit hai."** Nahi. Right side pehle `int` me banta hai. `1LL << 40` likho.

**"n(n + 1)/2 lagbhag n² hai, to formula dheema hai."** Formula 1 step hai. Uski *value* lagbhag n²/2 hai, isiliye 64 bit chahiye. Number kitna bada hai aur use nikalne me kitna samay lagta hai, in dono ko mat milao.

**"`(int)log2(n)` exact log deta hai."** Sirf chhote n ke liye. Badi powers of two ke paas `double` round ho jaata hai aur jawab 1 se galat. Upar ki table ke integer tareeke lo.

**"2^n theek hai kyunki n sirf 60 hai."** 2^60 ≈ 10^18 steps me lagbhag 300 saal lagenge. Exponential sirf lagbhag 25 tak ke n ke liye theek hai.
