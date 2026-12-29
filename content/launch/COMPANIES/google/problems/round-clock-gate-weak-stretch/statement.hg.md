Ek din me `m` minute hain, `0` se `m - 1` tak, aur minute `m - 1` ke baad phir minute `0` aata hai. Wahi `n` guard shifts har din chalti hain. **Sabse lamba weak stretch batao: uska pehla minute aur uski lambai.**

- Shift `s e` matlab ek guard minute `s` ke shuru se minute `e` ke shuru tak gate par hai, yaani minute `e` khud cover **nahi** hota.
- Agar `e < s` hai, to shift din ke aakhir se aage nikal jaati hai. Agar `e == s` hai, to guard **poora din** rehta hai.
- Minute **weak** hai agar gate par `k` se kam guards hain.
- Stretch round clock par lagataar weak minutes hain, isliye wo din ke aakhir se shuruaat me ja sakta hai.
- Kai stretch sabse lambe hon to sabse chhote pehle minute wala lo.
- Koi minute weak nahi to jawab `-1 0`. Har minute weak to `0 m`.

Function `weakStretch(m, k, shifts)` likho (Python aur C me: `weak_stretch`) jo pehla minute aur lambai lautaye.
