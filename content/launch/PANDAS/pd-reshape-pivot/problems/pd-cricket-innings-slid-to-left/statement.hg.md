Cricket scorebook mein har player ki ek row hai aur har match number `k` ke liye do columns: `runs_k` aur `balls_k`. Jis player ne match `k` mein batting nahi ki, uske dono cells khaali hain. Coach players ko **innings dar innings** compare karna chahta hai: har ek ne pehli baar batting ki, doosri baar, aur aage, match number chahe jo ho.

**`by_innings(book)` likho.** `book` ek DataFrame hai jisme column `player` aur jode `runs_k`, `balls_k` hain, **columns kisi bhi order mein**. Ek DataFrame return karo jiske index mein **saare** players alphabetical order mein hon. Uske columns innings numbers `1, 2, …, L` hain, jahan `L` kisi bhi player ki sabse zyada innings ki ginti hai. Har cell us innings ka text `runs/balls` hai, jaise `34/21`.

Innings match numbers ke order mein gini jaati hain. Player ki aakhri innings ke baad ke cells `NaN` hain. `0` runs wali innings, `0` balls ke saath bhi, innings hai.
