Ek cricket club har innings likhta hai: player, ground aur runs. Coach ko **har innings ke average runs** ki table chahiye: har player ki ek row, har ground ka ek column, aur saath mein ek `Total` column aur ek `Total` row.

**`average_table(innings)` likho.** `innings` ek DataFrame hai jisme columns `player`, `ground` aur `runs` hain. Ek DataFrame return karo jisme players alphabetical order mein hon aur phir `Total` row. Uske columns alphabetical order mein grounds hon aur phir `Total` column.

Har number un **saari innings** ka average hai jiske liye wo khada hai. Jaise, player ka `Total` us player ki har ground ki saari innings ka average hai. Jis ground par player ne kabhi batting nahi ki, us cell mein `NaN` hai.
