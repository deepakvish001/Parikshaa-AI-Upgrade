Ek bijli board ke `n` substations `m` two-way power lines se jude hain, har line ka ek loss hai. Do substations ke beech ka loss unhe jodne wali kisi bhi chain ke losses ka sabse chhota jod hai.

Board ke paas `q` proposals hain. Proposal `a b w` ka matlab hai `a` aur `b` ke beech `w` loss wali ek nayi two-way line. **Har proposal ke liye un unordered substation jodiyon ko gino jinhe faayda hoga**: unka loss strictly kam ho jaaye, ya wo aaj judi nahi hain aur jud jaayengi. Har proposal akela, aaj wale grid par, dekha jaata hai.

Function `helpedPairs(n, lines, proposals)` likho (Python aur C me: `helped_pairs`) jo har proposal ki ek ginti lautaye.
