Har query ke liye garden `s` se garden `t` tak ki wo walks gino jo `lo` se `hi` minute chalti hain.

`k` gardens one-way lanes se jude hain. `ways[i][j]` garden `i` se garden `j` tak alag lanes ki ginti hai (khud par bhi ho sakti hai). Kisi bhi lane me theek 1 minute lagta hai, bina ruke.

Query `s t lo hi` un walks ke liye hai jo `s` se shuru hon, kam se kam `lo` aur zyada se zyada `hi` minute chalein, aur `t` par khatam hon.

**Har query ke liye alag walks ki ginti modulo `1000000007` lautao.** Do walks alag hain agar unki length alag ho ya kisi minute me lane alag ho. 0 minute ki walk sirf `s = t` par hoti hai.

Function `windowWalks(ways, queries)` likho (Python aur C me: `window_walks`) jo jawab kram se lautaye.
