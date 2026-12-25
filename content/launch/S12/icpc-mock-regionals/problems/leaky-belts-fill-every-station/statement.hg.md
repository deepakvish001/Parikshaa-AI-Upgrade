`n` stations ek line me hain. Station `i` par `a_i` bolts hain. Station `i` aur `i+1` ke beech ek conveyor belt hai jo bolts kho deta hai: us par rakhe bolts me se wo `w_i` tak nigal leta hai.

Shift se pehle har belt **zyada se zyada ek baar** use ho sakta hai, tumhari chuni kisi ek direction me. Belt `i` par `x` bolts rakho to doosre end par `max(0, x − w_i)` bolts pahunchte hain. Station mile hue bolts aage bhej sakta hai. Koi station apne paas se zyada nahi bhej sakta.

**Sabse bada `T` batao jisse har station ke paas aakhir me kam se kam `T` bolts hon.**

Function `bestStock(a, w)` likho (Python aur C me: `best_stock`).
