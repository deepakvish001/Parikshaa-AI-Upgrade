Sorted row me numbers dhoondhne ka aisa plan banao ki total looks sabse kam hon aur kisi ko `h` se zyada na lagein.

`n` reels ek line me hain, left se right `1` se `n` tak numbered. Number reel ke neeche chhupa hai. Number `i` `freq[i]` baar maanga jaata hai.

Number `x` dhoondhne ke liye koi bhi reel uthao. Agar wo `x` nahi hai, to pata chalta hai ki `x` baayein hai ya daayein, aur us taraf ki doosri reel uthate ho. Har uthana ek **look** hai, aur jisme `x` mil jaaye wo bhi gina jaata hai.

Plan ek hi baar tay hota hai: pehle kaunsi reel, aur har nateeje ke baad kaunsi. **Kisi bhi number ko `h` se zyada looks nahi lagne chahiye.**

**Saari requests ke kul looks ki sabse chhoti ginti return karo. Agar koi plan limit nahi rakh sakta, to jawab `-1` hai.**

Function `fewestLooks(freq, h)` likho (Python aur C me: `fewest_looks`) jo wo lautaye.
