Ek sheher apne chai ke **markets** ko number dena chahta hai. Market ek lambi tedhi gali bhi ho sakta hai, isliye uska aakaar pehle se pata nahi.

Do stalls **paas** hain jab unki seedhi distance `reach` se **zyada nahi** hai. Har stall apne paas bhi hai.

- Stall **busy** hai jab kam se kam `crowd` stalls uske paas hon, khud ko gin kar.
- Do busy stalls jo paas hain, ek hi market mein hain, aur aise steps ki chain se jude busy stalls bhi.
- Jo stall busy nahi hai par kisi busy stall ke paas hai, wo apne **sabse nazdeek** busy stall ke market mein jaata hai. Kai barabar nazdeek hon to sabse chhote index wala gina jaata hai. Wo do markets ko kabhi nahi jodta.
- Baaki har stall akela hai aur use `-1` milta hai.

Markets ko `0, 1, 2, ...` number unke **busy** stalls ke sabse chhote index ke hisaab se milta hai.

**`market_labels(xy, reach, crowd)` likho.** `xy` shape `(n, 2)` ka integer array hai. Markets ki ginti aur har stall ke label ka integer array return karo. `xy` ko mat badalna.

8000 stalls mein 64 million pairs hote hain, aur memory limit 512 MB hai: har pair ke liye ek whole number wali ek hi table use poora bhar deti hai.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
