Ek costume ke `n` hisse hain jo `n − 1` seam lines se jude hain aur ek **tree** banate hain. **Aakhri silne wala hissa aur saare kram aise chuno ki zaroori table sabse chhoti ho.** Wo size aur aakhri hissa print karo; agar kai hisson se size barabar aaye, to sabse chhota part number do.

Aakhri hissa tay ho to har doosre hisse ka uski taraf ek padosi hota hai, uska parent; jin hisson ka parent wo hai wo uske children hain.

- Hissa `v` poora karne se pehle uske **saare children** ek ek karke poore karo, kisi bhi kram me jo tum chuno: ek child poori tarah (uske neeche sab ke saath) khatam hota hai, tabhi agle child ka kuch shuru hota hai.
- Poora hua child fold hokar table par rehta hai aur `g[child]` square units leta hai, jab tak uska parent sil na jaaye.
- `v` silne ke liye `w[v]` square units chahiye, folded children ke **alawa**.
- Uske baad sirf `v` ka folded piece, `g[v]`, bachta hai.

Table me poore kaam ka sabse bhara pal bhi aa jaana chahiye.

Function `bestLastPart(n, w, g, edges)` likho (Python aur C me: `best_last_part`) jo size aur part lautaye.
