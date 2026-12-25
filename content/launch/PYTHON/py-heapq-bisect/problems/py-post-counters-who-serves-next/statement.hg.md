Ek bade post office mein `k` counters hain, 1 se `k` tak numbered, sab minute 0 par free. Customers ek tay order mein aate hain; customer `i` minute `a` par aata hai aur use `d` minute chahiye.

Har customer ko, usi order mein, wo counter milta hai jo pichhle saare customers ke hisaab se **sabse pehle free hota hai**. Same minute par free counters mein sabse chhota number jeetta hai. Kaam minute `a` par ya counter free hone par shuru hota hai, jo bhi baad mein ho.

**Function `serve(k, customers)` likho** jo har customer ke liye pair `(counter, finish_minute)` return kare. `customers` `(a, d)` pairs ki list hai jisme `a` kabhi ghatta nahi.
