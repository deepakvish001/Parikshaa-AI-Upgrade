Ek mess mein `k` lines hain. Roll number wala student kisi ek line ke **peeche** lagta hai. Cook ek baar mein ek student ko khana deta hai: wo sirf lines ke **aage** khade students ko dekhta hai aur **sabse chhote roll number** wale ko leta hai. Peeche wale students tab tak serve nahi ho sakte jab tak aage na aa jaayein, chahe unka number kitna bhi chhota ho.

**Class `MessHall` likho:**
- `MessHall(int k)` `k` khali lines banata hai, number 1 se `k`.
- `void join(int line, int roll)` student ko line ke peeche lagata hai.
- `pair<int, int> serve()` chune gaye student ko hataata hai aur `{roll, line}` return karta hai, ya `{-1, -1}` agar saari lines khali hain.

Input ke saare roll numbers alag hain. Class ke aas paas ka program likha hua hai. Lines bahut zyada ho sakti hain, isliye `serve` ko sab lines nahi dekhni chahiye.
