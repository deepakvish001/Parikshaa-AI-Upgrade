Shabnam Nagpur ki ek food delivery ka complaint desk chalati hai. Ek sorter har complaint padhkar use kisi queue mein bhejta hai: `late`, `cold`, `missing` waghairah. Version 2 taiyaar hai. Uski team ne wahi complaints dono versions ko di aur tumhe do result sheet bheji. Wo likhti hai, "Purane ke 41 sahi, naye ke 43. Yaani do behtar?" Tum use batana chahte ho ki kaunsi complaints **sudhri** aur kaunsi **bigdi**.

**`compare(truth, old, new)` likho.**

- `truth` ek dict hai: complaint ID se sahi queue, jaisa uske logon ne milkar tay kiya.
- `old` aur `new` do sheets hain: `{"id": ..., "kind": ...}` ki lists, dono apne apne order mein. `kind` `null` (`None`) hai jab sorter ne koi queue nahi di. Ye **galat** jawab hai.
- Jo sorter dobara chalaya gaya, usne kuch complaints do baar likh di. **Baad wali** line maani jaati hai.
- Sheet mein test IDs ho sakti hain jo `truth` mein nahi hain. Unhe chhod do.

Sirf wahi complaint compare ho sakti hai jo `truth` mein ho aur **dono** sheets mein ho. Ek dict return karo:

- `both_right` aur `both_wrong`: kitni;
- `mended`: wo IDs jahan old galat aur new sahi hai; `broken`: wo IDs jahan old sahi aur new galat hai; dono text ki tarah sorted;
- `left_out`: `truth` ki kitni complaints compare nahi ho paayi.
