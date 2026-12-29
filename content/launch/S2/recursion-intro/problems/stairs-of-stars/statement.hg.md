Tumhe `n` milta hai. **`n` lines ki staircase print karo, jisme line `i` me theek `i` stars `*` hon aur kuch nahi.** Pehli row me 1 star, doosri me 2 stars, aur aakhri row me `n` stars.

Ise ek recursive function `stairs(n)` se likho:

- base case `n = 0` hai: bina steps wali seedhi kuch print nahi karti;
- warna `stairs(n)` pehle `stairs(n − 1)` ko bulata hai, jo rows 1 se `n − 1` tak print karta hai, aur phir `n` stars ki ek row print karta hai.

Rows chunne ke liye loop mat lagao: ye kaam recursion karta hai. Ek row ke stars banane ke liye loop (ya string repeat) theek hai.
