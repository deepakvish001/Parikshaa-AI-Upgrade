`n` rooms `m` two-way tubes se judi hain. Room `i` ka subject `s_i` aur number `a_i` hai: `a_i > 0` ho to usme us subject ke `a_i` folders hain, `a_i < 0` ho to us subject ki `-a_i` request slips, aur `0` matlab kuch nahi. **Match** ek slip aur usi subject ka ek folder hai jinke rooms tubes se linked hain, seedhe ya doosre rooms se hoke. Har slip aise har folder ke saath gini jaati hai.

Day `1` par tube `1` nikalti hai, day `2` par tube `2`, aur aise hi day `d` tak; tube `d+1` se `m` tak lagi rehti hain.

**Day `1` se pehle aur day `1` se `d` tak har din ke baad matches ki ginti batao.**

Function `tallySlips(n, subject, amount, tubes, d)` likho (Python aur C me: `tally_slips`) jo ye `d+1` numbers lautaye.
