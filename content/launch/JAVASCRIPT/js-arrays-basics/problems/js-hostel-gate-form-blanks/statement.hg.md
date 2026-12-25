Hostel ke gate register mein har wapsi ki ek row hai. Row ek array hai: `[name, room, hour, bag1, bag2, ...]`. Students kuch jagah khali chhod dete hain, aur kai rows jaldi khatam ho jaati hain.

**`readEntry(row)` likho.** Ye chaar cheezon ka array return karta hai: `[name, room, hour, bags]`.

- Gayab ya khali `name` ki jagah `"guest"`, `room` ki jagah `100`, aur `hour` ki jagah `21`.
- Khali matlab value `undefined` hai. Hour `0` aadhi raat hai: ye asli value hai aur `0` hi rehti hai.
- `bags` teesri jagah ke baad ki har cheez ka array hai, usi order mein. Kuch na ho to khali. Bag kabhi khali nahi hota.

Function ke aas paas ka program likha hua hai. Wo name, room, hour, bags ki ginti aur phir bags print karta hai.
