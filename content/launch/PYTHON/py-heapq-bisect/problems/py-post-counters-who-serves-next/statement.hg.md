Nikaalo ki har customer ko kaunsa counter serve karta hai aur kaam kab khatam hota hai. `k` counters hain, 1 se `k` tak numbered, sab minute 0 par free. Customer `i` minute `a` par aata hai aur use `d` minute chahiye.

Har customer ko, diye order me, wo counter milta hai jo pichhle saare customers ke hisaab se **sabse pehle free hota hai**. Same minute par free counters me sabse chhota number jeetta hai. Kaam minute `a` par ya counter free hone par shuru hota hai, jo bhi baad me ho.

**Function `serve(k, customers)` likho** jo har customer ke liye pair `(counter, finish_minute)` **return kare**. `customers` `(a, d)` pairs ki list hai jisme `a` kabhi ghatta nahi.
