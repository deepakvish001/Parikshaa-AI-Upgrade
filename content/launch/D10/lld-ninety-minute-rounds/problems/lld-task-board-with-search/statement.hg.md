**`Task`, `HasWord`, `InColumn`, `Both` aur `TaskBoard` classes likho**, ek team ke liye jo apne tasks ko ek column se doosre column mein le jaati hai.

`Filter` interface diya hua hai. Uska ek method `matches(task)` batata hai ki task search mein aata hai ya nahi. Program ke paas apna ek filter hai, `Longer`, aur wo apne filters ko kai searches ke liye rakhta hai.

- `Task` tumhara board banata hai. Uske paas `id()`, `title()` aur `column()` hain; `column()` us column ka naam hai jisme wo abhi hai.
- `HasWord(word)`: `word` title ke words mein se ek hai, poora word.
- `InColumn(column)`: task abhi us column mein hai.
- `Both(first, second)`: dono filters match karte hain. Wo koi bhi filter ho sakte hain.
- `TaskBoard()` bina columns ke shuru hota hai.
  - `addColumn(name, limit)`: true, ya false jab naam pehle se ho.
  - `setLimit(name, limit)`: anjaan column ke liye false. Agar column mein pehle se zyada tasks hain, to sab wahin rehte hain.
  - `add(id, column, title)`: task column ke ant mein aata hai. False jab id pehle se ho, column pata na ho, ya column bhara ho: usme `limit` ya usse zyada tasks hain.
  - `move(id, column)`: task doosre column ke ant mein jaata hai. False jab task ya column pata na ho, task pehle se usi column mein ho, ya column bhara ho.
  - `tasks(column)`: column ki ids, apne kram mein. Pata na ho to khaali.
  - `history(id)`: un sab columns ke naam jinme task raha hai, sabse purana pehle, abhi wala aakhir mein. Pata na ho to khaali.
  - `search(filter)`: saare match hone wale tasks ki ids, board par jodne ke kram mein.

Mana hui call kuch nahi badalti. Program ko jo bhi list milti hai, wo usme likhta hai; board ko isse farak nahi padna chahiye.

Python mein methods `add_column` aur `set_limit` hain; baaki ke naam wahi hain.
