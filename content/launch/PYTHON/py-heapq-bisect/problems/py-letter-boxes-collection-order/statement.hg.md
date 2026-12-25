Ek post office `k` letter boxes khaali karta hai. Box number `i` minute `start` par khaali hota hai, phir har `step` minute par, **hamesha ke liye**. Postmaster ko saare boxes ka ek timetable chahiye.

**Function `timetable(streams)` likho.** `streams` iterators ki list hai; har ek badhte minute ke saath `(minute, box_name)` pairs deta hai aur kabhi khatam nahi hota. Ek iterable return karo jo unke saare pairs minute ke order mein de. Jab do boxes ka minute same ho, to list mein **pehle wala** box pehle aata hai.

Function ke aas paas ka program likha hua hai. Wo tumhare result ke sirf pehle `m` pairs leta hai aur print karta hai. Jo solution poora stream padhne ki koshish karega wo kabhi khatam nahi hoga.
