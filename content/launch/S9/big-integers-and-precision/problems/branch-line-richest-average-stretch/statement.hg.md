Head office station `1` se railway network ped (tree) ki tarah failta hai. Baaki har station `i` ek pehle wale station `parent[i]` se juda hai, jo head office ke ek kadam paas hai. Station `i` ne aaj `gain[i]` rupaye kamaye (negative matlab nuksaan).

**Station v par khatam hone wala stretch** hai `v`, phir uska parent, phir uska parent, aur aise hi station `1` ki taraf kisi bhi station tak. Usme `v` hamesha hota hai. Uska **average** hai gains ka jod divided by stations ki ginti.

**Har station v ke liye batao ki sabse bade average wale stretch me kitne stations hain.** Agar kai stretches ka sabse bada average barabar hai, to **sabse lamba** lo.

Function `bestStretch(parent, gain)` likho (Python aur C me: `best_stretch`) jo ye `n` lengths lautaye.
