Density clustering se sheher ke chai **markets** ko number do, taaki kisi bhi shape ke market mil jaayein.

Do stalls **close** hain jab unki seedhi doori **zyada se zyada** `reach` ho; stall khud se close hai.

- Stall **busy** hai jab kam se kam `crowd` stalls us se close hon, khud bhi.
- Do close busy stalls ek market mein hain, aur aisi steps ki chain se jude busy stalls bhi.
- Jo stall busy nahi par kisi busy stall se close hai wo apne **sabse paas** busy stall ke market mein jaata hai (tie: sabse chhota index). Wo do markets ko kabhi nahi jodta.
- Baaki har stall ko `-1` milta hai.

Markets `0, 1, 2, ...` numbered hote hain, unke sabse chhote index wale **busy** stall ke hisaab se.

**`market_labels(xy, reach, crowd)` likho.** `xy` `(n, 2)` shape ka integer array hai. **Markets ki ginti aur har stall ke label wala integer array return karo.** `xy` mat badalna.

8000 stalls par 64 million jode hain aur memory 512 MB: har jode ke poore number wali ek table hi ise bhar deti hai.
