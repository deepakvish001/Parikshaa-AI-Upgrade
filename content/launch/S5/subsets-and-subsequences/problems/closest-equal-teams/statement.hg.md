`n` students (`n` even) hain, aur student `i` (0 se) ki strength `r[i]` hai. Unhe **theek `n / 2` ki do teams** me baanto; team ki strength uski ratings ka sum hai.

**Sabse kam possible farak `|strength of team A - strength of team B|`, aur use paane wale splits ki ginti print karo.**

Teams ke naam nahi, isliye sides badalna **wahi split** hai, ek baar ginta hai. Splits alag hain jab koi do students ek me saath aur doosre me alag hon, ratings same hon tab bhi. Ek baar ginne ke liye `r[0]` hamesha team A me rakho.

`splitTeams(r)` likho (Python aur C me: `split_teams`) jo dono numbers lautaaye. Students ko pick/not-pick recursion se ek ek rakho, har team ka size rakho, aur **prune** karo: ek team me `n / 2` hote hi baaki sab doosri me.
