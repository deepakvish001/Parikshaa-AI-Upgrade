`n` reaches ek line me hain, aur reach `i` ka bed `a_i` cm height par hai. Har reach ke liye nayi whole-number height `h_i` chuno; wo negative bhi ho sakti hai. Har step apni limit me rehna chahiye: `lo_i ≤ h_{i+1} - h_i ≤ hi_i`. Kul kaam `|h_i - a_i|` ka sum hai.

**Sabse kam kul kaam batao, aur wo plan bhi jo usse paata hai.** Agar kai plans me kaam sabse kam ho, to wo do jisme `h_1` sabse chhota ho; unme se jisme `h_2` sabse chhota ho; aur aise hi aage.

Function `bedPlan(a, lo, hi)` likho (Python aur C me: `bed_plan`) jo kaam aur `n` heights lautaye.
