`n` dishes dish `1` par rooted tree banati hain, jo control room ke paas hai. Baaki har dish `i` kisi length wali cable se dish `parent[i]` se judi hai.

Aaj raat ki list me `k` dishes ke naam hain. Cable **powered** honi chahiye agar wo kam se kam ek listed dish se dish `1` tak ke path par ho.

List se **theek ek** dish hatao taaki powered cable ki total length kam se kam ho. Hatayi gayi dish sirf list se hatti hai; uski cables se doosri dishes ke signal ab bhi jaate hain.

**Wo sabse chhota total aur hatane wali dish batao.** Agar kai dishes se same total aaye, to sabse chhote number wali dish hatao.

Function `bestDrop(n, parent, length, listed)` likho (Python aur C me: `best_drop`) jo total aur dish lautaye.
