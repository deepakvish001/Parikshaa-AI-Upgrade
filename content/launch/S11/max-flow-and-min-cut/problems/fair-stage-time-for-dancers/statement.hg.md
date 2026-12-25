Ek drama troupe me `k` dancers hain aur stage par `m` rehearsal slots hain. Slot `j` `minutes[j]` minute ka hai. Dancer `i` slot `j` me tabhi aa sakta hai jab `can[i][j]` `1` ho.

Slot ke minute kisi bhi tukdon me kaate ja sakte hain, fractions me bhi, aur un dancers ko diye ja sakte hain jo us slot me aa sakte hain. Koi minute do dancers ko nahi milta. Dancer ka **share** wo kul time hai jo use milta hai.

Director ko fair plan chahiye. Pehle, sabse chhota share jitna ho sake utna bada ho. Aise plans me, doosra sabse chhota share jitna ho sake utna bada ho, phir teesra, aur aage bhi.

**Fair plan me har dancer ka share nikalo.** Fair plan ke shares hamesha same hote hain, chahe cutting alag ho. Har share lowest terms me fraction `p/q` ki tarah do, pair `p q` banakar. Zero `0 1` hai.

Function `fairShares(k, m, minutes, can)` likho (Python aur C me: `fair_shares`).
