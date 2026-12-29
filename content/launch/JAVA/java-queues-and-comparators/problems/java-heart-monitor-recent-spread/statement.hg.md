Class `Monitor` likho, jo har reading ke baad **spread** lautaye: aakhri `w` seconds ki readings mein sabse badi minus sabse chhoti value.

Har reading mein second `t` aur value `v`. Seconds peechhe nahi jaate, par kai readings ek second ki ho sakti hain. Aakhri `w` seconds `t - w + 1` se `t` hain; sirf aa chuki readings ginti hain.

`new Monitor(w)` khaali shuru. `long add(int t, int v)` reading rakhta hai aur spread lautata hai.
