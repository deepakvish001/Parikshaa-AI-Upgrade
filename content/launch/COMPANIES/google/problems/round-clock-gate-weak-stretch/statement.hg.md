Indore ke ek godown ka gate din-raat dekha jaata hai. Ek din me `m` minute hain, `0` se `m - 1` tak, aur minute `m - 1` ke baad phir minute `0` aata hai. Wahi shifts har din chalti hain.

`n` shifts hain. Shift `s e` ka matlab hai ki ek guard minute `s` ke shuru se minute `e` ke shuru tak gate par hai, yaani minute `e` khud cover **nahi** hota. Agar `e < s` hai, to shift din ke aakhir se aage nikal jaati hai. Agar `e == s` hai, to guard **poora din** rehta hai.

Koi minute **weak** hai agar gate par `k` se kam guards hain. Stretch matlab round clock par lagataar weak minutes, isliye wo din ke aakhir se shuruaat me ja sakta hai.

**Sabse lamba weak stretch batao: uska pehla minute aur uski lambai.** Agar kai stretch sabse lambe hain, to sabse chhote pehle minute wala lo. Agar koi minute weak nahi hai, to jawab `-1 0` hai. Agar har minute weak hai, to jawab `0 m` hai.

Function `weakStretch(m, k, shifts)` likho (Python aur C me: `weak_stretch`) jo pehla minute aur lambai lautaye.
