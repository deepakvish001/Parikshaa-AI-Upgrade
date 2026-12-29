**`readEntry(row)` likho.** Ye gate register ki ek row, array `[name, room, hour, bag1, bag2, ...]`, ko chaar cheezon ke array `[name, room, hour, bags]` mein badalta hai. Row jaldi khatam ho sakti hai ya usme khali jagah ho sakti hai.

- Gayab ya khali `name` ki jagah `"guest"`, `room` ki jagah `100`, aur `hour` ki jagah `21`.
- Khali matlab value `undefined` hai. Hour `0` aadhi raat hai: ye asli value hai aur `0` hi rehti hai.
- `bags` teesri jagah ke baad ki har cheez ka array hai, usi order mein. Kuch na ho to khali. Bag kabhi khali nahi hota.

Function ke aas paas ka program likha hua hai. Wo name, room, hour, bags ki ginti aur phir bags print karta hai.
