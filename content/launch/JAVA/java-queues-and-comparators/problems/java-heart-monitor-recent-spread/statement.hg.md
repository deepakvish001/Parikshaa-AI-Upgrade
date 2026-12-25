Hospital ka monitor readings record karta hai. Har reading ka ek second `t` aur value `v` hai. Seconds kabhi peeche nahi jaate, par ek hi second ki kai readings ho sakti hain.

Har reading ke baad screen **spread** dikhati hai: pichhle `w` seconds ki readings mein sabse badi value minus sabse chhoti value, yaani jinka second `t - w + 1` se `t` tak hai. Sirf aa chuki readings ginti hain.

**Class `Monitor` likho.** `new Monitor(w)` khaali shuru hota hai. `long add(int t, int v)` reading rakhta hai aur spread return karta hai.
