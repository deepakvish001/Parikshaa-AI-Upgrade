Tumhe `n` rows aur `m` columns ka map milta hai. Har cell land ke liye `#` ya paani ke liye `.` hai. Land cells do tarah ke ginne hain:

1. **Akela** land cell wo `#` hai jiske bagal me koi `#` nahi. "Bagal" matlab **4 side neighbours**: upar, neeche, left aur right. Diagonal cells nahi ginte. Map ke bahar ka padosi hota hi nahi, to wo land nahi.
2. Land cell **border** par tab hai jab wo map ki pehli row, aakhri row, pehle column ya aakhri column me ho.

**Kitne zameen wale cells akele hain, aur kitne zameen wale cells border par hain?**

Do functions likho: `countLone(g)` akele zameen wale cells ki ginti lautata hai, aur `countBorder(g)` border par zameen wale cells ki ginti. Inke aas-paas ka program map padhta hai aur dono numbers print karta hai.

Ek cell dono numbers me gina ja sakta hai. Agar kisi tarah ki zameen nahi hai, to wo number 0 hai. Map ka square hona zaroori nahi.
