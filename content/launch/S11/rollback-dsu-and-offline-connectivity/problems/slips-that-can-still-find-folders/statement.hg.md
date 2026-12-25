Museum annexe me `n` rooms hain jo `m` pneumatic message tubes se judi hain. Tube se message dono taraf jaata hai. Room `i` ek subject `s_i` dekhta hai aur uska ek number `a_i` hai: agar `a_i > 0` to room me us subject ke `a_i` folders hain, agar `a_i < 0` to us subject ko maangne wali `-a_i` request slips hain, aur `0` matlab kuch nahi.

Ek **match** matlab ek slip aur usi subject ka ek folder, jinke rooms tubes se linked hain, seedhe ya doosre rooms se hoke. Har slip aise har folder ke saath gini jaati hai.

Mazdoor day `1` par tube `1` nikaalte hain, day `2` par tube `2`, aur aise hi day `d` tak. Tube `d+1` se `m` tak lagi rehti hain.

**Day `1` se pehle aur day `1` se `d` tak har din ke baad matches ki ginti batao.**

Function `tallySlips(n, subject, amount, tubes, d)` likho (Python aur C me: `tally_slips`) jo ye `d+1` numbers lautaye.
