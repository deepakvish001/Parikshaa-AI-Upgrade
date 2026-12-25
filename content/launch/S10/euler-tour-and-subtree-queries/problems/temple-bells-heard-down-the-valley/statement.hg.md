Ek ghaati me `n` gaon hain. Gaon `1` sabse upar, mandir par hai. Baaki har gaon `v` apne **upar wale gaon** `parent[v]` ke neeche hai, aur beech ka raasta `len[v]` metre lamba hai, to saare gaon ek tree banate hain.

Kuch gaon me ghanti hai. Gaon `v` ki ghanti ki aawaaz **sirf neeche** jaati hai: wo khud `v` me aur `v` ke neeche wale (yaani `v` se neeche utar kar milne wale) har us gaon me sunai deti hai jiski `v` se raaste ki doori `reach[v]` metre ya kam hai. Jis gaon me ghanti nahi, uska `reach[v] = -1` hai.

**Har gaon ke liye gino ki wahan kitni ghantiyan sunai deti hain.**

Function `bellsHeard(n, parent, len, reach)` likho (Python aur C me: `bells_heard`) jo `n` counts lautaye.
