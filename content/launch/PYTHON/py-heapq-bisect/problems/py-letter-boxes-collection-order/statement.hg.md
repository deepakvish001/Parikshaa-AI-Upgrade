`k` letter boxes ke collection times ko ek timetable me merge karo. Har box minute `start` par, phir har `step` minute par, **hamesha ke liye** khaali hota hai.

**Function `timetable(streams)` likho.** `streams` iterators ki list hai; har ek badhte minute ke saath `(minute, box_name)` pairs deta hai aur kabhi khatam nahi hota. Ek **iterable return karo** jo unke saare pairs minute ke order me de. Jab do boxes ka minute same ho, to list me **pehle wala** box pehle aata hai.

Function ke aas paas ka program tumhare result ke sirf pehle `m` pairs leta hai aur print karta hai. Jo solution poora stream padhne ki koshish karega wo kabhi khatam nahi hoga.
