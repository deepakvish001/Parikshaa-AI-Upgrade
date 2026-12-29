Boxes depots ke tree me main depot ki taraf upar jaate hain, aur har depot jitne aayein utne rakh leta hai. Depot `1` main depot hai. Baaki har depot `i` se uske **parent** `parent[i]` tak `dist[i]` km ki road hai. Parent ka number child se bada bhi ho sakta hai.

Depot `i` par `have[i]` boxes hain aur `room[i]` boxes ki jagah. Boxes sirf depot `1` ki taraf chalte hain.

Depot tab tak rukta hai jab tak saare children apne boxes bhej na dein. Apne aur aaye hue boxes me se jitne jagah me aate hain rakh leta hai, aur **baaki saare** vans me parent ko bhejta hai. Ek van me zyada se zyada `k` boxes, aur wo ye road ek baar chalti hai. Ek depot ki vans saath bhari jaati hain, taaki sabse kam vans lagein. Khaali jagah un boxes ke kaam nahi aati jo na us depot par hain na uske neeche.

Depot `1` par jo boxes nahi aate wo **bahar reh jaate hain**.

**Saari vans ki kul doori nikaalo, aur depot `1` ke bahar bache boxes ki ginti.** Sirf parent ki taraf wala raasta gina jaata hai.

Function `moveReturns(n, k, parent, dist, have, room)` likho (Python aur C me: `move_returns`) jo ye do numbers lautaye.
