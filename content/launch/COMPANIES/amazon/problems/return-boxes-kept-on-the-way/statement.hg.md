Ek shop ke depots ek tree banate hain. Depot `1` main depot hai. Baaki har depot `i` se uske **parent** depot `parent[i]` tak ek road hai, jo `dist[i]` km lambi hai. Depot ke numbers kisi khaas order me nahi hain: parent ka number child se bada bhi ho sakta hai.

Aaj raat depot `i` par `have[i]` return boxes hain aur shelf me `room[i]` boxes ki jagah hai. Boxes sirf depot `1` ki taraf chalte hain.

Depot tab tak rukta hai jab tak uske saare children apne boxes bhej na dein. Phir uske paas apne boxes aur aaye hue boxes hote hain. Jitne uski jagah me aate hain utne wo rakh leta hai, aur **baaki saare** vans me parent ko bhejta hai. Ek van me zyada se zyada `k` boxes aate hain aur wo ye road ek baar chalti hai. Ek depot ki vans saath bhari jaati hain, taaki sabse kam vans lagein. Kisi depot par khaali bachi jagah un boxes ke kaam nahi aati jo na us par hain na uske neeche.

Depot `1` ka koi parent nahi. Jo boxes wahan nahi aate wo **bahar reh jaate hain**.

**Saari vans ki kul doori nikaalo, aur depot `1` ke bahar bache boxes ki ginti.** Sirf parent ki taraf wala raasta gina jaata hai.

Function `moveReturns(n, k, parent, dist, have, room)` likho (Python aur C me: `move_returns`) jo ye do numbers lautaye.
