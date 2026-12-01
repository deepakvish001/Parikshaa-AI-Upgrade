Meera apni school project file ka cover bana rahi hai. Use cover par **stars ki seedhi (staircase)** chahiye: pehli row me 1 star, doosri row me 2 stars, aur aise hi aakhri row me `n` stars.

Tumhe `n` milta hai. **Seedhi print karo: `n` lines, jahan line `i` me theek `i` stars `*` hon aur kuch nahi.**

Ise ek recursive function `stairs(n)` se likho:

- base case `n = 0` hai: bina steps wali seedhi kuch print nahi karti;
- warna `stairs(n)` pehle `stairs(n − 1)` ko bulata hai, jo rows 1 se `n − 1` tak print karta hai, aur phir `n` stars ki ek row print karta hai.

Rows chunne ke liye loop mat lagao: ye kaam recursion karta hai. Ek row ke stars banane ke liye loop (ya string repeat) theek hai.
