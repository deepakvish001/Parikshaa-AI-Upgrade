Ravi ka school project **Chilika lake** ke baare me hai. Ek drone ne lake ke ek hisse ki photo li, aur uski teacher ne use `n` rows aur `m` columns ke ek map me badal diya. Har cell zameen ke liye `#` hai ya paani ke liye `.`.

Ravi ko apne chart ke liye do numbers chahiye.

1. **Akela** zameen wala cell wo `#` hai jiske bagal me koi `#` nahi. "Bagal me" ka matlab hai **4 side wale padosi**: upar, neeche, baayein aur daayein. Diagonal cells nahi gine jaate. Map ke bahar ka padosi hota hi nahi, isliye wo zameen nahi hai.
2. Zameen wala cell **border** par hai jab wo map ki pehli row, aakhri row, pehle column ya aakhri column me ho.

**Kitne zameen wale cells akele hain, aur kitne zameen wale cells border par hain?**

Do functions likho: `countLone(g)` akele zameen wale cells ki ginti lautata hai, aur `countBorder(g)` border par zameen wale cells ki ginti. Inke aas-paas ka program map padhta hai aur dono numbers print karta hai.

Ek cell dono numbers me gina ja sakta hai. Agar kisi tarah ki zameen nahi hai, to wo number 0 hai. Map ka square hona zaroori nahi.
