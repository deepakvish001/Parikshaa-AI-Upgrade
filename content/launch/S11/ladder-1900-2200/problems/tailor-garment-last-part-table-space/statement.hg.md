Ek shaadi ke costume ke `n` hisse hain, jo `n − 1` seam lines se jude hain aur ek **tree** banate hain. Tailor ek hisse ko **aakhri** chunti hai. Tab har doosre hisse ka uski taraf jaate raaste par ek hi padosi hota hai, jise uska parent kehte hain, aur jin hisson ka parent wo hai wo uske children hain.

Hissa `v` poora karne se pehle uske **saare children** poore karne hote hain, ek ek karke: ek child poori tarah (uske neeche sab ke saath) khatam hota hai, tabhi agle child ka kuch shuru hota hai. Children ka kram wo khud chunti hai.

- Poora hua child fold hokar table par rehta hai aur `g[child]` square units leta hai, jab tak uska parent sil na jaaye.
- Hissa `v` khud silne ke liye `w[v]` square units chahiye, folded children ke **alawa**.
- `v` silne ke baad uske children uske andar hain: sirf `v` ka folded piece, `g[v]`, bachta hai.

Table itni badi honi chahiye ki poore kaam ke sabse bhare pal me bhi sab aa jaaye.

**Aakhri hissa aur saare kram aise chuno ki zaroori table sabse chhoti ho.** Wo size aur aakhri hissa print karo. Agar kai hisson se size barabar aaye, to sabse chhota part number do.

Function `bestLastPart(n, w, g, edges)` likho (Python aur C me: `best_last_part`) jo size aur part lautaye.
