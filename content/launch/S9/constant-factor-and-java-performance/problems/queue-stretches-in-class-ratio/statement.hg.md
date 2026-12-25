`n` log ek booking counter par line me khade hain. String `queue` aage se peeche tak unki class batati hai: `S` (sleeper), `A` (AC) ya `G` (general). Quota teen poore numbers `p`, `q` aur `r` hai.

**Stretch** ek ya zyada logon ka group hai jo ek dusre ke bagal me khade hain. Wo **fair** hai agar usme `S`, `A` aur `G` logon ki ginti `p : q : r` ratio me ho. Matlab wo kisi number `t > 0` ke liye `t·p`, `t·q` aur `t·r` hain. `t` ka poora number hona zaroori nahi: quota `2 : 4 : 6` me ek `S`, do `A` aur teen `G` fair hain.

**Fair stretches gino.** Alag jagah wale stretches alag hain, chahe unke letters same hon.

Function `quotaStretches(n, p, q, r, queue)` likho (Python aur C me: `quota_stretches`) jo ye ginti lautaye.
