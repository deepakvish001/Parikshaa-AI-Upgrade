Ek food delivery control room me ek laal **surge light** hai. Minute `m` ke liye light un orders ko dekhti hai jo minutes `m - w + 1, ..., m` me aaye (pichhle `w` minutes). Minute `m` me wo tabhi jalti hai jab aise kam se kam `k` orders hon.

Tumhe din ke har order ka minute milta hai, non-decreasing order me. Ek hi minute me kai orders aa sakte hain. Aakhri order ke baad bhi light chalti rehti hai, jab tak window me orders kam na pad jaayein.

**Batao light kul kitne minutes jali, aur kitne alag stretches me jali.** Stretch matlab lagataar minutes ka sabse lamba tukda jisme light on rahi.

Function `surgeReport(times, w, k)` likho (Python aur C me: `surge_report`) jo ye do numbers lautaye.
