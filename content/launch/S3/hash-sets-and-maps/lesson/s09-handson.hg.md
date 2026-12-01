**Task: queries ka jawab dene wala set.** q queries padho (1 ≤ q ≤ 2 · 10^5): "add x", "del x", "has x" ya "count", |x| ≤ 10^9 ke saath. "has x" par yes ya no print karo; "count" par print karo ki set me kitni values hain. add 5, add 12, has 5, has 7, add 5, count, del 5, has 5, count ke liye output yes, no, 2, no, 1 hai.

C++ me `unordered_set<long long>` aur Java me `HashSet<Long>` use karo: har query average O(1), kul O(q). Starter har query padhta hai aur "no" aur 0 print karta hai; sirf set gayab hai.

Jaal: "has" ka jawab `count` ya `find` se do, kabhi `[]` se nahi. Tez input lo, output 1 string ya 1 `StringBuilder` me banao, aur shuru me jagah reserve karo taaki set kabhi rehash na kare.
