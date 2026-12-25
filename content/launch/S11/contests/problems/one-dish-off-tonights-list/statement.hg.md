Ek radio array me `n` dishes hain. Dish `1` control room ke paas hai. Baaki har dish `i` ek cable se dish `parent[i]` se judi hai, aur har cable ki ek length hai. Isliye kisi bhi dish se dish `1` tak theek ek cable path hai.

Aaj raat ki list me `k` dishes ke naam hain. Cable **powered** honi chahiye agar wo kam se kam ek listed dish se dish `1` tak ke path par ho.

Night operator list se **theek ek** dish hatayega, taaki powered cable ki total length kam se kam ho jaye. **Wo sabse chhota total aur hatane wali dish batao.** Agar kai dishes se same total aaye, to sabse chhote number wali dish hatao.

Hatayi gayi dish sirf list se hatti hai. Uski cables se doosri dishes ke signal ab bhi jaate hain.

Function `bestDrop(n, parent, length, listed)` likho (Python aur C me: `best_drop`) jo total aur dish lautaye.
