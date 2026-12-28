Deep network layers ki ek chain hai. Har layer apne se pehli sheet se numbers ki ek nayi sheet banati hai, aur wapsi mein in sab sheets ki phir zaroorat padti hai, aakhri ki sabse pehle. Sabko rakhna shayad memory mein na samaye. Par jo sheet phenk di gayi, use pehle ki kisi rakhi hui sheet se **dobara banaya** ja sakta hai.

Sheets ke number `0` se `n - 1` tak hain, aur sheet `i` shelf par `sizes[i]` jagah leti hai. Tum chunte ho ki kaunsi sheets **rakhni** hain. Sheet `0`, yaani input, hamesha rakhi jaati hai. Rakhi hui sheets chain ko **tukdon** mein kaatti hain: ek tukda wo saari sheets hain jo ek rakhi sheet ke baad aur agli rakhi sheet se pehle hain, ya chain ke ant tak. Tukda khaali ho sakta hai.

- Jaate waqt rakhi hui sheets shelf par jaati hain aur rehti hain. **Aakhri** tukde ki sheets bhi rehti hain, kyunki unki turant zaroorat hai.
- Wapsi mein tukde aakhri se pehle tak liye jaate hain. Ek tukde ke liye uski saari sheets chain mein usse theek pehle wali rakhi sheet se dobara banti hain, aur wo shelf par **ek saath** hoti hain. Chain mein uske baad wali rakhi sheets kaam aa chuki aur ja chuki hain; **tukde se pehle wali saari rakhi sheets abhi wahin hain**.

To rakhi sheets $k_j$ aur $k_{j+1}$ (ya ant $n$) ke beech ke tukde ke liye shelf ko chahiye:

$$\text{load}_j = \sum_{i \le j} \text{sizes}[k_i] + \sum_{k_j < m < k_{j+1}} \text{sizes}[m]$$

aur **peak** saare tukdon ka sabse bada load hai. Shelf ke bahar ki chhoti kaam wali memory nahi ginte.

**`least_shelf(sizes)` likho.** `sizes` whole numbers ka 1-D array hai. Teen cheezein return karo: sabse chhota mumkin peak; tumhara chunaav kitni sheets dobara banata hai, yaani saari sheets jo na rakhi hain na aakhri tukde mein; aur rakhi hui sheets ki badhti list. Agar kai chunaav sabse chhote peak tak pahunchein, to koi bhi sahi hai.
