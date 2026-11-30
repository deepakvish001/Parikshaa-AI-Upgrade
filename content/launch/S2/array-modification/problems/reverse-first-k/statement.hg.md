Rahul Kolkata ki College Street par ek bookshop me kaam karta hai. Aage wale rack ki har kitaab par ek code number hai, aur rack left se right ek hi line hai.

Aaj subah naye helper ne ek carton khola aur rack ki pehli `k` kitaabein ulte kram me rakh di: jo kitaab pehli honi chahiye wo ab `k`-th hai, aur jo `k`-th honi chahiye wo ab pehli hai. Unke baad ki kitaabein theek hain. Rahul sirf wahi hissa theek karna chahta hai, apne do haathon se, us hisse ke dono siron se kitaabein swap karke aur andar ki taraf chalte hue.

**Pehli `k` kitaabon ka kram ulta karo aur poora rack print karo.**

Function `reverseFirstK(a, k)` likho. Ise book codes ka array `a` aur number `k` milta hai, aur ye `a` ko **in place** badalta hai: `a[0]` ko `a[k - 1]` se swap karo, phir `a[1]` ko `a[k - 2]` se, aur andar ki taraf chalo jab tak dono indexes mil na jaayein. Index `k` se aage ke boxes hilne nahi chahiye. Ye kuch return nahi karta. Baaki program call ke baad `a` ko ek line me, single spaces ke saath, print karta hai.

`k` 1 aur `n` ke beech hai. Agar `k` 1 hai, to kuch nahi badalta. Agar `k` `n` hai, to poora rack ulta ho jaata hai. Do kitaabon ka code same ho sakta hai; har code print karo, dohraya hua bhi.
