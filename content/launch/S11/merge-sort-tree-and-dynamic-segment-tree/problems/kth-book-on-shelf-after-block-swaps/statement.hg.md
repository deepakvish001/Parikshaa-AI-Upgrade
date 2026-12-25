Ek university library me accession number `1` se `n` tak ki kitabein hain. Shuru me saari shelves par hain.

Exchange counter numbers ke poore blocks par kaam karta hai. Events ek ek karke hote hain:

- `1 l r`: `l` se `r` tak ke number wali har kitab apni jagah badalti hai. Jo shelf par thi wo ab issue ho gayi, aur jo issue thi wo wapas shelf par aa gayi.
- `2 k`: ek reader us kitab ka number poochta hai jo abhi shelf par `k`-vi hai, sabse chhote accession number se ginte hue.

**Har type `2` event ke liye wo accession number batao, ya `-1` agar shelf par `k` se kam kitabein hain.**

Function `kthOnShelf(n, events)` likho (Python aur C me: `kth_on_shelf`) jo jawab order me lautaye. Dhyan do ki `n` `10^9` tak ho sakta hai.
