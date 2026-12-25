Sangamner ke paas ek canal me ek line me `n` reaches hain. Reach `i` ka bed abhi `a_i` cm height par hai. Engineer har reach ke liye ek nayi whole-number height `h_i` chunta hai. Height negative bhi ho sakti hai.

Reach `i` se reach `i+1` tak ka har **step** apni limit me rehna chahiye: `lo_i ≤ h_{i+1} - h_i ≤ hi_i`. Ek reach ko 1 cm badalne ka kharch `1` unit kaam hai, to kul kaam `|h_i - a_i|` ka sum hai.

**Sabse kam kul kaam batao, aur wo plan bhi jo usse paata hai.** Agar kai plans me kaam sabse kam ho, to wo do jisme `h_1` sabse chhota ho; unme se jisme `h_2` sabse chhota ho; aur aise hi aage.

Function `bedPlan(a, lo, hi)` likho (Python aur C me: `bed_plan`) jo kaam aur `n` heights lautaye.
