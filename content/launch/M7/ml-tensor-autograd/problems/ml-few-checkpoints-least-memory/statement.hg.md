Chain mein chuno ki kin layer outputs ko rakhna hai, taaki backward pass ki peak memory sabse kam ho.

Outputs (sheets) `0` se `n - 1` tak numbered hain, aur sheet `i` memory mein `sizes[i]` jagah leti hai. Tum chunte ho kaunsi sheets **rakhni** hain. Sheet `0`, input, hamesha rakhi jaati hai. **Stretch** ek rakhi sheet ke baad aur agli rakhi sheet se pehle (ya end tak) ki saari sheets hai. Wo khaali bhi ho sakta hai.

- Forward mein rakhi sheets store hoti hain aur rehti hain. **Aakhri** stretch ki sheets bhi rehti hain.
- Backward mein stretches aakhri se pehle ki taraf chalte hain. Stretch ki saari sheets usse theek pehle wali rakhi sheet se dobara banti hain aur memory mein **saath** hoti hain. Chain mein baad ki rakhi sheets jaa chuki hain; **stretch se pehle ki saari rakhi sheets abhi bhi hain**.

To rakhi sheets $k_j$ aur $k_{j+1}$ (ya end $n$) ke beech ke stretch ke liye:

$$\text{load}_j = \sum_{i \le j} \text{sizes}[k_i] + \sum_{k_j < m < k_{j+1}} \text{sizes}[m]$$

**Peak** sabse bada load hai. Iske bahar ki chhoti work memory nahi gini jaati.

**`least_shelf(sizes)` likho.** `sizes` whole numbers ka 1-D array hai. Teen cheezein return karo: sabse chhota mumkin peak; tumhara chunaav kitni sheets dobara banata hai (wo sab jo na rakhi hain na aakhri stretch mein); aur rakhi sheets ki badhti list. Kai chunaav sabse chhote peak tak pahunchein to koi bhi sahi hai.
