Ek dukaan apne bills computer par file karti hai. **Folder** me folders aur bills hote hain; **bill** me sirf ek amount hota hai. `/2030/may/b7` jaisa path root folder `/` se shuru karke naam batata hai.

- `save(path, amount)`: `path` par bill rakho aur raaste ke missing folders bana do. `path` par pehle se bill ho to uska amount badal do. `1` lautao. Agar `path` ek folder hai, ya aakhri se pehle wala koi naam bill hai, to `0` lautao aur kuch mat badlo.
- `total(path)`: `path` wale bill ka amount lautao, ya `path` folder ke andar kahin bhi pade saare bills ka sum. `path` par kuch na ho to `0`.
- `move(src, dst)`: `src` bill ya folder ko, andar ke sab kuch ke saath, aise khiskao ki uska path `dst` ban jaaye. `1` lautao. `0` lautao aur kuch mat badlo, jab tak ye sab sach na ho: `src` maujood hai, `dst` par kuch nahi, `dst` ka parent ek maujood folder hai, aur `dst`, `src` ke andar nahi hai.

Folders khali ho jaayen tab bhi rehte hain.

**Class `BillFolders` likho**, constructor `BillFolders()` aur ye teen methods ke saath. `total` folder ke andar ki cheezon par ghoom nahi sakta. C me constructor `folders_new` hai.
