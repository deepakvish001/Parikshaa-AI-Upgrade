Mess ki lambi table par `n` plates hain, har ek mein kuch rotiyan. Cook baar baar unke paas se guzarta hai.

**Function `int playRound(vector<int>& plates, int kind, int x)` likho.**

- Kind `1`, parosna: har plate par `x` rotiyan aur rakho.
- Kind `2`, limit: jis plate par `x` se zyada rotiyan hain use `x` par le aao.
- Kind `3`, sirf andaaza: agar har student apni plate se `x` rotiyan khaaye to kitni bachengi? `x` se kam wali plate khali hoti hai, zero se neeche kabhi nahi. Plates badalni **nahi** chahiye.

Kind `1` aur `2` mein round ke baad sab plates ki kul rotiyan return karo. Kind `3` mein andaaze wala number return karo.

Program plates aur rounds padhta hai, tumhara function call karta hai aur print karta hai.
