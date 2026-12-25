Exam cell raw score ko `m` moderation rules se, **diye gaye order mein**, badalta hai. Rule `(a, b)` score `s` ko `(a * s + b)` modulo `1000000007` bana deta hai. Phir `q` students apna final score poochte hain.

`Rule` hai `record Rule(long a, long b)`.

**`static Rule mergeRules(List<Rule> rules)` likho.** **Ek** aisa rule return karo jo har score ke saath wahi kare jo saare `m` rules ek ke baad ek karte hain. `a` aur `b` dono `1000000007` se chhote rakho. Khali list ke liye wo rule return karo jo kuch nahi badalta.

Program tumhara ek rule `q` scores par lagata hai. `reduce` try karo, jo stream ko ek single value mein fold karta hai.
