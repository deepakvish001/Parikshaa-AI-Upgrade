`k` queues hain. Student kisi line ke **peeche** lagta hai. Cook sirf har line ke **aage** wale ko dekhta hai aur **sabse chhote roll number** wale ko khana deta hai; peeche wale aage aane tak wait karte hain.

**Class `MessHall` likho:**
- `MessHall(int k)` `k` khali lines banata hai, number 1 se `k`.
- `void join(int line, int roll)` student ko line ke peeche lagata hai.
- `pair<int, int> serve()` chune gaye student ko hataata hai aur `{roll, line}` return karta hai, ya `{-1, -1}` agar saari lines khali hain.

Input ke saare roll numbers alag hain. Class ke aas paas ka program likha hua hai. Lines bahut zyada ho sakti hain, isliye `serve` ko sab lines nahi dekhni chahiye.
