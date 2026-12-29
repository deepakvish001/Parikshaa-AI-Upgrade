Wide scorebook ko innings number wali table banao: har player ki pehli batting, doosri batting, aur aage, match number chahe jo ho.

**`by_innings(book)` likho.** `book` ek DataFrame hai jisme column `player` aur har match number `k` ke liye jodi `runs_k`, `balls_k` hai, **columns kisi bhi order me**. Jis player ne match `k` me batting nahi ki, uske dono cells khaali hain.

**Ek DataFrame return karo** jiske index me **saare** players alphabetical order me hon. Uske columns innings numbers `1, 2, …, L` hain, jahan `L` kisi bhi player ki sabse zyada innings ki ginti hai. Har cell us innings ka text `runs/balls` hai, jaise `34/21`.

Innings match numbers ke order me gini jaati hain. Player ki aakhri innings ke baad ke cells `NaN` hain. `0` runs wali innings, `0` balls ke saath bhi, innings hai.
