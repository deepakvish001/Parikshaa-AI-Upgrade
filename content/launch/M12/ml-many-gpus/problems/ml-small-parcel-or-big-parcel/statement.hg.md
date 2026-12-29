`k` machines (**sheds**) me tables jodne ke do tareekon ko compare karo, aur wo table size dhoondo jahan dono barabar time lein.

Har shed ke paas `S` MB ki apni table hai, sabki shape same. Ant me har shed ke paas sabka **sum** hona chahiye.

`x` MB ka parcel ek shed se doosre me `a + x / B` ms leta hai: `a` belt shuru karne me, phir har ms `B` MB. `x` MB ka parcel shed ke paas wale me jodne me `c · x` ms aur. Sheds ke alag pairs ek saath kaam kar sakte hain. Round tab khatam hota hai jab saare parcels aa jaayein aur jahan zaroorat ho jud jaayein.

**Knock-out tareeka.** Har round me khel me bache sheds jodiyan banate hain. Jodi ka ek apna sab, `S` MB, doosre ko bhejta hai, jo jodta hai; bhejne wala bahar. Ginti odd ho to ek shed wait karke andar rehta hai. Ye tab tak jab tak ek shed ke paas poora sum ho. Phir sum wapas jaata hai: har round me jiske paas hai wo saare `S` MB ek aise shed ko bhejta hai jiske paas nahi, jab tak sabke paas ho. Wapsi me kuch nahi judta.

**Circle tareeka.** Sheds gol me khade hain aur har table `S / k` MB ke `k` barabar pieces me kati hai. Har round me har shed ek piece agle ko bhejta hai. Pehle `k - 1` rounds me aaya piece judta hai; uske baad ke `k - 1` rounds me sirf jagah par rakha jaata hai.

**`belt_times(k, a, B, c, sizes)` likho.** `sizes` `S` ki values ka 1-D float array hai. Har size ke liye knock-out time aur circle time (dono arrays), aur **switch size** return karo: sabse chhota `S ≥ 0` jahan dono tareeke same time lein. `k = 1` par kuch nahi bheja jaata, to dono times aur switch size 0. `S = 0` wali table bhi apne parcels bhejti hai, aur har ek `a` leta hai.

Pehle kaagaz par nikaalo. `k` bada ho sakta hai, aur sizes bahut ho sakte hain.
