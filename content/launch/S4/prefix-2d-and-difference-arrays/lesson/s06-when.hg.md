Prefix sums aur difference arrays 1 idea ke 2 pehlu hain. Prefix badlaavon ko totals me badalta hai. Difference totals ko badlaavon me badalta hai. To poochho: **kya badalta hai, aur kya padha jaata hai?**

| Problem | Tool | Cost |
|---|---|---|
| Sthir values, bahut se range ya rectangle sums | prefix sum (1D ya 2D) | O(n·m + q) |
| Bahut se adds, values ant me ek baar padhi jaati hain | difference array (1D ya 2D) | O(k + n·m) |
| Pehle bahut se adds, phir bahut se sums | difference, phir result ka prefix | O(k + n·m + q) |
| Adds aur sums mile-jule | Fenwick ya segment tree (baad me) | har step O(log n) |

3rd row contests me aam hai. Updates se 2D difference ke zariye final grid banao, phir us grid ka 2D prefix. Dono passes wahi 4-term formula use karte hain.

Statement me jaldi pehchaan:

- "Sthir grid par **q queries ka jawab do**": prefix sum.
- "**Har operation ek range me jodta hai**", phir "result print karo": difference array.
- "**Har point ko kitne intervals dhakte hain**?": `x = 1` ke saath difference array.
- "**Saare operations ke baad** queries ka jawab do": dono, isi kram me.

2000 × 2000 ke grid me 4 · 10^6 cells hain. Us par kuch passes 1 second me aa jaate hain. 10^5 updates ke liye har rectangle par loop nahi aata.

> **Note:** Difference array ek **offline** tool hai. Use pehli read se pehle saare updates chahiye.
