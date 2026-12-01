Mysuru ke Dussehra mele me Raju bachchon ke liye ek toy train chalata hai. Coaches **engine wale sire** (front) par ya **peeche** jode ja sakte hain, aur alag sirf dono me se kisi ek sire se kiye ja sakte hain. Maa-baap Raju se baar-baar poochhte hain ki unke bachche ka coach engine se kitna door hai.

`q` commands hain, har line par ek. Har coach ka ek number hai, aur poore input me har coach number zyada se zyada ek baar joda jaata hai.

- `F x`: coach `x` ko engine ke saath jodo.
- `B x`: coach `x` ko peeche jodo.
- `f`: engine ke saath wala coach alag karo. Jawab uska number hai, ya `EMPTY` agar train me koi coach nahi.
- `b`: aakhri coach alag karo. Jawab uska number hai, ya `EMPTY` agar train me koi coach nahi.
- `P x`: jawab coach `x` ki engine se gini position hai (engine ke saath wala coach position 1 par hai), ya `GONE` agar coach `x` abhi juda nahi hai.

**Commands ko kram se chalao aur har `f`, `b` aur `P` ka jawab apni line par print karo.**

Paanch functions likho: `attachFront(x)`, `attachBack(x)`, `detachFront()`, `detachBack()` aur `positionOf(x)`. Dono detach functions khaali train ke liye `-1` lautate hain, aur `positionOf(x)` `-1` lautata hai jab coach `x` juda nahi hai. Python aur C me naam `attach_front`, `attach_back`, `detach_front`, `detach_back` aur `position_of` hain. Har command `O(1)` time le.
