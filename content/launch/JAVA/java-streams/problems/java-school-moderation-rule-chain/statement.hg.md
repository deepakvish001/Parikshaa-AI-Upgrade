`record Rule(long a, long b)` ke saath `static Rule mergeRules(List<Rule> rules)` likho: **ek** rule do jo har score par wahi kare jo saare `m` rules **diye order mein** ek ke baad ek karte.

Rule `(a, b)` score `s` ko `(a * s + b)` modulo `1000000007` banata hai. `a` aur `b` dono `1000000007` se chhote rakho. Khaali list ke liye kuch na badalne wala rule do.

Program tumhara ek rule `q` scores mein har ek par lagata hai. `reduce` try karo, jo stream ko ek value mein samet-ta hai.
