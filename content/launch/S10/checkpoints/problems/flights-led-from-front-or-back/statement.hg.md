Passing-out parade ke liye `n` cadets ek line me khadi hain. Cadet `i` ke paas `a[i]` flying hours hain. Line ka order badal nahi sakta.

Commandant line ko **flights** me kaatta hai. Flight saath-saath khadi cadets ka ek group hai, aur har cadet theek ek flight me hoti hai. Har flight ko ek leader chahiye, jo uske do ends me se ek par march karta hai. Isliye flight tabhi **allowed** hai jab uski **pehli ya aakhri** cadet ke hours us flight ki har doosri cadet se kam na hon.

**Gino ki line ko kitne tareekon se kaat sakte hain jisme har flight allowed ho.** Do tareeke alag hain agar koi cut ek me hai aur doosre me nahi. Ek cadet wali flight hamesha allowed hai.

Count bahut bada ho sakta hai, isliye use modulo `10^9 + 7` me do.

Function `countSplits(a)` likho (Python aur C me: `count_splits`) jo ye count lautaye.
