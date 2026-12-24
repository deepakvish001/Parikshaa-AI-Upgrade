Ek bookbinder `n` dhaage ki reels ek line me rakhti hai, baayein se daayein `1` se `n` tak number ki hui. Number reel ke neeche likha hai, to padhne ke liye reel uthani padti hai. Mahine bhar me reel number `i` `freq[i]` baar maangi jaati hai.

Number `x` dhoondne ke liye wo koi bhi reel uthati hai. Agar wo `x` nahi hai, to use pata chal jaata hai ki `x` baayein hai ya daayein, aur wo us taraf ki doosri reel uthati hai. Har uthana ek **look** hai, aur jis look me `x` mil jaye wo bhi gina jaata hai. Wo apna plan ek hi baar tay karti hai: pehle kaunsi reel, aur har nateeje ke baad kaunsi.

Uske haath thak jaate hain, isliye **kisi bhi number ko `h` se zyada looks nahi lagne chahiye**.

**Poore mahine ke kul looks ki sabse chhoti ginti batao. Agar koi plan limit nahi rakh sakta, to jawab `-1` hai.**

Function `fewestLooks(freq, h)` likho (Python aur C me: `fewest_looks`) jo wo lautaye.
