Folders aur bills design karo jisme kisi bhi folder ka total uske andar ghoome bina mile.

**Folder** me folders aur bills hote hain; **bill** me sirf ek amount. `/2030/may/b7` jaisa path root folder `/` se naam batata hai.

- `save(path, amount)`: `path` par bill rakho aur missing folders bana do. Wahan pehle se bill ho to amount badal do. `1` lautao. Agar `path` folder hai, ya aakhri se pehle wala koi naam bill hai, to `0` lautao aur kuch mat badlo.
- `total(path)`: `path` wale bill ka amount, ya `path` folder ke andar kahin bhi pade saare bills ka sum; kuch na ho to `0`.
- `move(src, dst)`: `src` bill ya folder ko, andar ke sab kuch ke saath, aise khiskao ki uska path `dst` ban jaaye. `1` lautao. `0` lautao aur kuch mat badlo, jab tak ye sab sach na ho: `src` maujood hai, `dst` par kuch nahi, `dst` ka parent maujood folder hai, aur `dst`, `src` ke andar nahi.

Folders khaali ho jaayen tab bhi rehte hain.

**Class `BillFolders` likho**, constructor `BillFolders()` aur ye teen methods ke saath. `total` folder ke andar ki cheezon par ghoom nahi sakta. C me constructor `folders_new` hai.
